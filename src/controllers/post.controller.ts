import postService from "@services/post.service.js";
import { Request, Response, NextFunction } from "express";

import type {PostAttributes, PostCreationAttributes} from "@models/post.model.js";

import ApiSuccess from "@shared/success/ApiSuccess.js";

class PostController {
    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const postCreationAttributes: PostCreationAttributes = req.body;
            const newPost = await postService.create(postCreationAttributes);

            return res.status(201).json(ApiSuccess.Created<PostAttributes>('Post created successfully.', newPost));
        } catch (error) {
            return next(error);
        }
    }
}

export default new PostController();