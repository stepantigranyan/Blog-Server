import { Request, Response, NextFunction} from "express";
import chatService from "@services/chat.service.js";
import ApiSuccess from "@shared/success/ApiSuccess.js";

class ChatController {
    async createChat(req: Request, res: Response, next: NextFunction) {
        try {
            const user1Id = req.user.id as string;
            const user2Id = req.body.id as string;

            await chatService.createChat(user1Id, user2Id);

            return res.sendStatus(204);
        } catch(error) {
            next(error);
        }
    }

    async getChats(req: Request, res: Response, next: NextFunction) {
        try {
            const id = req.user.id as string;
            const offset = req.query.offset as string;

            const chats = await chatService.getChats(id, Number(offset));

            return res.status(200).json(ApiSuccess.OK('Chats', chats));
        } catch(error) {
            next(error);
        }
    }
}

export default new ChatController();