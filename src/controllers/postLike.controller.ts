import { Request, Response, NextFunction } from "express";

import postLikeService from "@services/postLike.service.js";
import ApiSuccess from "@shared/success/ApiSuccess.js";

class PostLikeController {
    async like(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user.id as string;
            const postId = req.body.postId as string;

            await postLikeService.like(userId, postId);
            return res.status(200).json(ApiSuccess.NoContent('Post liked successfully'));
        } catch (error) {
            next(error);
        }
    }

    async removeLike(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user.id as string;
            const postId = req.body.postId as string;

            await postLikeService.removeLike(userId, postId);
            return res.status(200).json(ApiSuccess.NoContent('Post liked successfully'));
        } catch (error) {
            next(error);
        }
    }
}

export default new PostLikeController();