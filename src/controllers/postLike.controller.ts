import { Request, Response, NextFunction } from "express";

import postLikeService from "@services/postLike.service.js";
import ApiSuccess from "@shared/success/ApiSuccess.js";
import PostLikeService from "@services/postLike.service.js";
import postService from "@services/post.service.js";

class PostLikeController {
  async like(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id as string;
      const postId = req.body.postId as string;

      await postLikeService.like(userId, postId);
      return res
        .status(200)
        .json(ApiSuccess.NoContent("Post liked successfully"));
    } catch (error) {
      next(error);
    }
  }

  async removeLike(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id as string;
      const postId = req.body.postId as string;

      await postLikeService.removeLike(userId, postId);
      return res
        .status(200)
        .json(ApiSuccess.NoContent("Post liked successfully"));
    } catch (error) {
      next(error);
    }
  }

  async getLikedPosts(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.user.id as string;
      const { offset } = req.query;

      const posts = await PostLikeService.getLikedPosts(id, Number(offset));

      return res.status(200).json(ApiSuccess.OK("Liked posts", posts));
    } catch (error) {
      next(error);
    }
  }

  async checkLike(req: Request, res: Response, next: NextFunction) {
    try {
      const postId = req.params.postId as string;
      const userId = req.user.id as string;

      const isLiked = await postLikeService.checkLike(userId, postId);
      return res.status(200).json(ApiSuccess.OK<boolean>('ok', isLiked));
    } catch(error) {
      next(error);
    }
  }
}

export default new PostLikeController();
