import { Router } from "express";
import postController from "@controllers/post.controller.js";
import checkAuth from "@shared/middlewares/checkAuth.js";

const postRouter = Router();

postRouter.post('/', checkAuth, postController.create);
postRouter.get('/', postController.getAll);
postRouter.get('/:slug', postController.getOne);
postRouter.put('/:id', postController.edit);
postRouter.delete('/:id', postController.delete);

export default postRouter;