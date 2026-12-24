import { Request, Response, NextFunction } from "express";
import commentService from "@services/comment.service.js";
import ApiSuccess from "@shared/success/ApiSuccess.js";

class CommentController {
  async createComment(req: Request, res: Response, next: NextFunction) {
    try {
      const postId = req.body.postId as string;
      const parentId = req.body.parentId as string;
      const content = req.body.content as string;
      const userId = req.user.id as string;

      const comment = await commentService.createComment(
        content,
        userId,
        postId,
        parentId,
      );
      return res
        .status(200)
        .json(ApiSuccess.OK("Comment created successfully", comment));
    } catch (error) {
      next(error);
    }
  }

  async getComments(req: Request, res: Response, next: NextFunction) {
    try {
      const postId = req.params.postId as string;
      const offset = req.query.offset as string;

      const comments = await commentService.getComments(postId, Number(offset));

      return res.status(200).json(ApiSuccess.OK("Comments", comments));
    } catch (error) {
      next(error);
    }
  }

  async getReplies(req: Request, res: Response, next: NextFunction) {
    try {
      const postId = req.params.postId as string;
      const offset = req.query.offset as string;

      const replies = await commentService.getReplies(postId, Number(offset));

      return res.status(200).json(ApiSuccess.OK("Replies successfully retrieved", replies));
    } catch(error) {
      next(error);
    }
  }

  async editComment(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.commentId as string;
      const content = req.body.content as string;

      const editedPost = await commentService.editComment(id, content);
      return res.status(200).json(ApiSuccess.OK("Comment edited successfully", editedPost));
    } catch (error) {
      next(error);
    }
  }


  async deleteComment(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      await commentService.deleteComment(id);
      return res.sendStatus(204);
    } catch (error) {
      next(error);
    }
  }
}

export default new CommentController();
