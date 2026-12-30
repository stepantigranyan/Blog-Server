import { Request, Response, NextFunction } from "express";
import messageService from "@services/message.service.js";
import ApiSuccess from "@shared/success/ApiSuccess.js";

class MessageController {
    async sendMessage(req: Request, res: Response, next: NextFunction) {
        try {
            const chatId = req.params.chatId as string;
            const content = req.body.content as string;
            const senderId = req.user.id as string;

            const message = await messageService.sendMessage(
                chatId,
                senderId,
                content,
            );

            return res
                .status(201)
                .json(ApiSuccess.Created("Message sent successfully.", message));
        } catch (error) {
            return next(error);
        }
    }

    async getChatMessages(req: Request, res: Response, next: NextFunction) {
        try {
            const chatId = req.params.chatId as string;
            const userId = req.user.id as string;
            const limit = req.query.limit ? Number(req.query.limit) : 30;
            const offset = req.query.offset ? Number(req.query.offset) : 0;

            const messages = await messageService.getChatMessages(
                chatId,
                userId,
                limit,
                offset,
            );

            return res
                .status(200)
                .json(ApiSuccess.OK("Messages retrieved successfully.", messages));
        } catch (error) {
            return next(error);
        }
    }

    async editMessage(req: Request, res: Response, next: NextFunction) {
        try {
            const messageId = req.params.messageId as string;
            const content = req.body.content as string;
            const userId = req.user.id as string;

            const updatedMessage = await messageService.editMessage(
                messageId,
                userId,
                content,
            );

            return res
                .status(200)
                .json(ApiSuccess.OK("Message updated successfully.", updatedMessage));
        } catch (error) {
            return next(error);
        }
    }

    async deleteMessage(req: Request, res: Response, next: NextFunction) {
        try {
            const messageId = req.params.messageId as string;
            const userId = req.user.id as string;

            console.log(messageId, 'delete');

            const result = await messageService.deleteMessage(messageId, userId);

            return res
                .status(200)
                .json(ApiSuccess.OK("Message deleted successfully.", result));
        } catch (error) {
            return next(error);
        }
    }

    async markMessagesAsRead(req: Request, res: Response, next: NextFunction) {
        try {
            const chatId = req.params.chatId as string;
            const lastMessageId = req.body.lastMessageId as string;
            const userId = req.user.id as string;

            const result = await messageService.markMessagesAsRead(
                chatId,
                userId,
                lastMessageId,
            );

            return res
                .status(200)
                .json(ApiSuccess.OK("Messages marked as read.", result));
        } catch (error) {
            return next(error);
        }
    }
}

export default new MessageController();