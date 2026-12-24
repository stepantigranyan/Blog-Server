import { Router } from "express";
import commentController from "@controllers/comment.controller.js";
import checkAuth from "@shared/middlewares/checkAuth.js";

const commentRouter = Router();

commentRouter.post("/", checkAuth, commentController.createComment);
commentRouter.get("/replies/:postId", commentController.getReplies);
commentRouter.get("/:postId", commentController.getComments);
commentRouter.put("/:commentId", commentController.editComment);
commentRouter.delete("/:id", checkAuth, commentController.deleteComment);

export default commentRouter;
