import postService from "@services/post.service.js";
import { Request, Response, NextFunction } from "express";

import type {
  PostAttributes,
  PostCreationAttributes,
} from "@models/post.model.js";

import ApiSuccess from "@shared/success/ApiSuccess.js";
import postLikeService from "@services/postLike.service.js";
import {SORT_TYPES} from "@lib/consts.js";

class PostController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const postCreationAttributes: PostCreationAttributes = req.body;
      const userId = req.user.id;
      const newPost = await postService.create(userId, postCreationAttributes);

      return res
        .status(201)
        .json(
          ApiSuccess.Created<PostAttributes>(
            "Post created successfully.",
            newPost,
          ),
        );
    } catch (error) {
      return next(error);
    }
  }

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const slug = req.params.slug! as string;
      const userId = req.user?.id as string;

      const post = await postService.getOne(slug, userId);

      return res
        .status(200)
        .json(ApiSuccess.OK(`Post Found. Slug: ${slug}`, post));
    } catch (error) {
      next(error);
    }
  }

  async getMy(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.user.id;
      const posts = await postService.getMy(id);

      return res
        .status(200)
        .json(ApiSuccess.OK<PostAttributes>(`Your posts.`, posts));
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { offset, limit, content, sort } = req.query;
      const userId = req.user?.id as string;

      const posts = await postService.getAll(
        Number(limit),
        Number(offset),
        String(sort) as SORT_TYPES,
        userId,
        String(content),
      );

      return res
        .status(200)
        .json(
          ApiSuccess.OK<{ count: number; rows: PostAttributes[] }>(
            `All Posts`,
            posts,
          ),
        );
    } catch (error) {
      next(error);
    }
  }

  async getFollowersAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { offset, limit, sort } = req.query;
      const userId = req.user.id as string;

      const posts = await postService.getAll(
        Number(limit) || 4,
        Number(offset) || 0,
        String(sort) as SORT_TYPES,
        userId,
        undefined,
        true
      );

      return res
        .status(200)
        .json(
          ApiSuccess.OK<{ count: number; rows: PostAttributes[] }>(
            `All Posts`,
            posts,
          ),
        );
    } catch (error) {
      next(error);
    }
  }

  async edit(req: Request, res: Response, next: NextFunction) {
    try {
      const slug = req.params.slug! as string;
      const editingData = req.body;
      const userId = req.user.id as string;

      const editedPost = await postService.edit(slug, userId, editingData);

      return res
        .status(200)
        .json(
          ApiSuccess.OK<PostAttributes>(
            `Post Edited successfully.`,
            editedPost,
          ),
        );
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const slug = req.params.slug! as string;
      await postService.delete(slug);

      return res
        .status(204)
        .json(ApiSuccess.NoContent("Post deleted successfully."));
    } catch (error) {
      next(error);
    }
  }
}

export default new PostController();
