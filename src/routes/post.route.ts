import { Router } from "express";
import postController from "@controllers/post.controller.js";

const postRouter = Router();

postRouter.post('/', postController.create);

export default postRouter;