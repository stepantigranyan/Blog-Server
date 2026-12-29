import { Request, Response, NextFunction } from "express";
import chatService from "@/services/chat.service.js";

class ChatController {
    async getOrCreateDirectChat(req: Request, res: Response, next: NextFunction) {
        try {
            const currentUserId = req.user.id as string;
            const targetUsername = req.body.targetUsername as string;

            const chat = await chatService.getOrCreateDirectChat(
                currentUserId,
                targetUsername,
            );

            return res.status(200).json(chat);
        } catch (error) {
            next(error);
        }
    }

    async createGroupChat(req: Request, res: Response, next: NextFunction) {
        try {
            const creatorId = req.user.id as string;
            const title = req.body.title as string;
            const memberIds = req.body.members as string[];

            const chat = await chatService.createGroupChat(
                creatorId,
                title,
                memberIds,
            );

            return res.status(201).json(chat);
        } catch (error) {
            next(error);
        }
    }


    async getUserChats(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.id as string;
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 20;

            const result = await chatService.getUserChats(userId, page, limit);

            return res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }


    async getChatDetails(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user.id as string;
            const chatId = req.params.chatId as string;

            const chat = await chatService.getChatDetails(chatId, userId);

            return res.status(200).json(chat);
        } catch (error) {
            next(error);
        }
    }

    async deleteChat(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.id;
            const chatId = req.params.chatId as string;

            const result = await chatService.deleteChat(chatId, userId);

            return res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }
}

export default new ChatController();