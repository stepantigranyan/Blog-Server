import { Router } from "express";
import postController from "@controllers/post.controller.js";
import checkAuth from "@shared/middlewares/checkAuth.js";
import {postCreationValidator} from "@middlwares/validation/post/post.creation.validation.js";

const postRouter = Router();

postRouter.post('/', checkAuth, postCreationValidator, postController.create);
postRouter.get('/', postController.getAll);
postRouter.get('/:slug', postController.getOne);
postRouter.put('/:id', postController.edit);
postRouter.delete('/:id', postController.delete);

export default postRouter;