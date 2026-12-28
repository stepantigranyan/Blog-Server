import { Router } from "express";
import messageController from "@controllers/message.controller.js";
import checkAuth from "@shared/middlewares/checkAuth.js";


const messageRouter = Router();

messageRouter.use(checkAuth);

messageRouter.get("/:chatId", messageController.getChatMessages);
messageRouter.post("/:chatId", messageController.sendMessage);
messageRouter.patch("/:chatId/read", messageController.markMessagesAsRead);
messageRouter.patch("/item/:messageId", messageController.editMessage);
messageRouter.delete("/item/:messageId", messageController.deleteMessage);

export default messageRouter;