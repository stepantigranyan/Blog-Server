import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import chatService from "@services/chat.service.js";
import messageService from "@services/message.service.js";
import ApiError from "@shared/errors/ApiError.js";

const onlineUsers = new Map<string, Set<string>>();
const parseCookies = cookieParser();

export function initSocket(httpServer: HttpServer) {
    const io = new Server(httpServer, {
        cors: {
            origin: process.env.CLIENT_URL || "http://localhost:3000",
            credentials: true,
        },
    });

    io.use((socket, next) => {
        parseCookies(socket.request as any, {} as any, (err) => {
            if (err) return next(ApiError.Unauthorized("Unauthorized"));

            const token =
                (socket.request as any).cookies?.accessToken ||
                socket.handshake.auth?.token;

            if (!token) return next(ApiError.Unauthorized("Unauthorized"));

            try {
                const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET!) as {
                    id: string;
                };
                socket.data.userId = decoded.id;
                next();
            } catch {
                next(ApiError.Unauthorized("Unauthorized"));
            }
        });
    });

    io.on("connection", (socket: Socket) => {
        const userId: string = socket.data.userId;

        socket.join(`user:${userId}`);

        if (!onlineUsers.has(userId)) {
            onlineUsers.set(userId, new Set());
            socket.broadcast.emit("user_status", { userId, isOnline: true });
        }
        onlineUsers.get(userId)!.add(socket.id);

        socket.on(
            "get_online_users",
            (userIds: string[], callback?: (statuses: Record<string, boolean>) => void) => {
                const statuses: Record<string, boolean> = {};
                userIds.forEach((id) => {
                    statuses[id] = onlineUsers.has(id);
                });
                callback?.(statuses);
            }
        );

        socket.on("chat:join", async (chatId: string, callback?: (res: any) => void) => {
            try {
                await chatService.getChatDetails(chatId, userId);
                socket.join(`chat:${chatId}`);
                callback?.({ ok: true });
            } catch (error: any) {
                callback?.({ ok: false, message: error.message });
            }
        });

        socket.on("chat:leave", (chatId: string) => {
            socket.leave(`chat:${chatId}`);
        });

        socket.on(
            "message:send",
            async (
                payload: { chatId?: string; recipientId?: string; content: string },
                callback?: (res: any) => void
            ) => {
                try {
                    let targetChatId = payload.chatId as string;

                    if (!targetChatId && payload.recipientId) {
                        const chat = await chatService.getOrCreateDirectChat(
                            userId,
                            payload.recipientId
                        );
                        targetChatId = chat!.id;

                        socket.join(`chat:${targetChatId}`);
                        io.in(`user:${payload.recipientId}`).socketsJoin(`chat:${targetChatId}`);
                    }

                    const message = await messageService.sendMessage(
                        targetChatId,
                        userId,
                        payload.content
                    );

                    io.to(`chat:${targetChatId}`).emit("message:new", message);

                    const chatDetails = await chatService.getChatDetails(targetChatId, userId);
                    chatDetails.members?.forEach((member: any) => {
                        io.to(`user:${member.userId}`).emit("chat:updated", {
                            chatId: targetChatId,
                            lastMessage: message,
                        });
                    });

                    callback?.({ ok: true, message, chatId: targetChatId });
                } catch (error: any) {
                    callback?.({ ok: false, message: error.message });
                }
            }
        );

        socket.on(
            "message:read",
            async (
                payload: { chatId: string; lastReadMessageId: string },
                callback?: (res: any) => void
            ) => {
                try {
                    await messageService.markMessagesAsRead(
                        payload.chatId,
                        userId,
                        payload.lastReadMessageId
                    );

                    socket.to(`chat:${payload.chatId}`).emit("messages:read", {
                        chatId: payload.chatId,
                        userId,
                        lastReadMessageId: payload.lastReadMessageId,
                    });

                    callback?.({ ok: true });
                } catch (error: any) {
                    callback?.({ ok: false, message: error.message });
                }
            }
        );

        socket.on("typing:start", (chatId: string) => {
            socket.to(`chat:${chatId}`).emit("typing:update", {
                chatId,
                userId,
                isTyping: true,
            });
        });

        socket.on("typing:stop", (chatId: string) => {
            socket.to(`chat:${chatId}`).emit("typing:update", {
                chatId,
                userId,
                isTyping: false,
            });
        });

        socket.on("disconnect", () => {
            const userSockets = onlineUsers.get(userId);
            if (!userSockets) return;

            userSockets.delete(socket.id);

            if (userSockets.size === 0) {
                onlineUsers.delete(userId);
                socket.broadcast.emit("user_status", {
                    userId,
                    isOnline: false,
                    lastSeenAt: new Date(),
                });
            }
        });
    });

    return io;
}