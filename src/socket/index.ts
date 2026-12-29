import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import chatService from "@services/chat.service.js";
import messageService from "@services/message.service.js";
import userService from "@services/user.service.js";
import ApiError from "@shared/errors/ApiError.js";
import messageRepository from "@repositories/message.repository.js";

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
                const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
                    id: string;
                };
                socket.data.userId = decoded.id;
                next();
            } catch {
                next(ApiError.Unauthorized("Unauthorized"));
            }
        });
    });

    const emitChatUpdatedToMembers = async (
        chatId: string,
        actorUserId: string,
        lastMessage: any
    ) => {
        const rawChatDetails = await chatService.getChatDetails(
            chatId,
            actorUserId
        );
        const chatDetails =
            typeof rawChatDetails?.toJSON === "function"
                ? rawChatDetails.toJSON()
                : JSON.parse(JSON.stringify(rawChatDetails));

        await Promise.all(
            (chatDetails.members || []).map(async (member: any) => {
                const otherMember = chatDetails.members.find(
                    (m: any) => m.userId !== member.userId
                );

                const unreadCount = await messageRepository.getUnreadCount(
                    chatId,
                    member.userId,
                    lastMessage.id
                );

                io.to(`user:${member.userId}`).emit("chat:updated", {
                    chatId,
                    lastMessage,
                    unreadCount,
                    chat: {
                        ...chatDetails,
                        unreadCount,
                        title:
                            chatDetails.title ||
                            otherMember?.user?.username ||
                            otherMember?.username,
                        otherUser: otherMember?.user || otherMember,
                        lastMessage,
                    },
                });
            })
        );
    };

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
            (
                userIds: string[],
                callback?: (statuses: Record<string, boolean>) => void
            ) => {
                const statuses: Record<string, boolean> = {};
                userIds.forEach((id) => {
                    statuses[id] = onlineUsers.has(id);
                });
                callback?.(statuses);
            }
        );

        socket.on(
            "chat:join",
            async (chatId: string, callback?: (res: any) => void) => {
                try {
                    await chatService.getChatDetails(chatId, userId);
                    socket.join(`chat:${chatId}`);
                    callback?.({ ok: true });
                } catch (error: any) {
                    callback?.({ ok: false, message: error.message });
                }
            }
        );

        socket.on("chat:leave", (chatId: string) => {
            socket.leave(`chat:${chatId}`);
        });

        socket.on(
            "message:send",
            async (
                payload: {
                    chatId?: string;
                    recipientUsername?: string;
                    content: string;
                },
                callback?: (res: any) => void
            ) => {
                try {
                    const trimmedContent = payload.content?.trim();
                    if (!trimmedContent) {
                        return callback?.({
                            ok: false,
                            message: "Message cannot be empty",
                        });
                    }

                    let targetChatId = payload.chatId as string;

                    if (!targetChatId && payload.recipientUsername) {
                        const recipient = await userService.getOne(
                            payload.recipientUsername
                        );
                        const chat = await chatService.getOrCreateDirectChat(
                            userId,
                            recipient.id
                        );
                        targetChatId = chat!.id;

                        socket.join(`chat:${targetChatId}`);
                    }

                    if (!targetChatId) {
                        return callback?.({
                            ok: false,
                            message: "chatId or recipientUsername is required",
                        });
                    }

                    const rawMessage = await messageService.sendMessage(
                        targetChatId,
                        userId,
                        trimmedContent
                    );

                    io.to(`chat:${targetChatId}`).emit(
                        "message:new",
                        rawMessage
                    );

                    await emitChatUpdatedToMembers(
                        targetChatId,
                        userId,
                        rawMessage
                    );

                    callback?.({ ok: true, rawMessage, chatId: targetChatId });
                } catch (error: any) {
                    console.error("message:send error:", error);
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
            if (!socket.rooms.has(`chat:${chatId}`)) return;
            socket.to(`chat:${chatId}`).emit("typing:update", {
                chatId,
                userId,
                isTyping: true,
            });
        });

        socket.on("typing:stop", (chatId: string) => {
            if (!socket.rooms.has(`chat:${chatId}`)) return;
            socket.to(`chat:${chatId}`).emit("typing:update", {
                chatId,
                userId,
                isTyping: false,
            });
        });

        socket.on(
            "message:delete",
            async (
                payload: { messageId: string },
                callback?: (res: any) => void
            ) => {
                try {
                    const result = await messageService.deleteMessage(
                        payload.messageId,
                        userId
                    );

                    io.to(`chat:${result.chatId}`).emit("message:deleted", {
                        messageId: result.messageId,
                        chatId: result.chatId,
                        newLastMessage: result.newLastMessage,
                    });

                    await emitChatUpdatedToMembers(
                        result.chatId,
                        userId,
                        result.newLastMessage
                    );

                    callback?.({ ok: true, ...result });
                } catch (error: any) {
                    console.error("message:delete error:", error);
                    callback?.({ ok: false, message: error.message });
                }
            }
        );

        socket.on("disconnecting", () => {
            for (const room of socket.rooms) {
                if (room.startsWith("chat:")) {
                    const chatId = room.replace("chat:", "");
                    socket.to(room).emit("typing:update", {
                        chatId,
                        userId,
                        isTyping: false,
                    });
                }
            }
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