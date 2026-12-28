import { Router } from "express";
import chatController from "@/controllers/chat.controller.js";
import checkAuth from "@shared/middlewares/checkAuth.js";

const chatRouter = Router();

chatRouter.use(checkAuth);
chatRouter.post("/direct", chatController.getOrCreateDirectChat);
chatRouter.post("/group", chatController.createGroupChat);
chatRouter.get("/", chatController.getUserChats);
chatRouter.get("/:chatId", chatController.getChatDetails);
chatRouter.delete("/:chatId", chatController.deleteChat);

export default chatRouter;