import commentRepository from "@repositories/comment.repository.js";
import userRepository from "@repositories/user.repository.js";
import ApiError from "@shared/errors/ApiError.js";
import postRepository from "@repositories/post.repository.js";
import { CommentModel } from "@models/comment.model.js";
import { UserModel } from "@/models/index.js";
import {Sequelize} from "sequelize";

class CommentService {
  async createComment(
    content: string,
    userId: string,
    postId: string,
    parentId?: string,
  ) {
    const user = await userRepository.getOneById(userId);

    if (!user) {
      throw ApiError.BadRequest("User not found");
    }

    const post = await postRepository.getOneById(postId);

    if (!post) {
      throw ApiError.BadRequest("Post not found");
    }

    if (parentId) {
      const parentComment = await commentRepository.getCommentById(parentId);

      if (!parentComment) {
        throw ApiError.BadRequest("Comment not found");
      }
    }

    return await commentRepository.createComment(
      content,
      userId,
      postId,
      parentId,
    );
  }

  async getComments(postId: string, offset: number) {
    return await commentRepository.getComments({
      offset: offset ?? 0,
      limit: 10,
      order: [['createdAt', 'DESC']],
      where: {
        postId,
        parentId: null,
      },
      attributes: {
        include: [
          [
            Sequelize.literal(`(
          SELECT COUNT(*)::int
          FROM "comments" AS "replies"
          WHERE "replies"."parentId" = "CommentModel"."id"
        )`),
            'repliesCount',
          ]
        ],
      },
      include: [
        { model: UserModel, as: "author", attributes: ["id", 'username', 'firstName', 'lastName'] },
      ]
    });
  }

  async getReplies(postId: string, offset: number) {
    return await commentRepository.getComments({
      offset: offset ?? 0,
      limit: 10,
      order: [['createdAt', 'DESC']],
      where: {
        parentId: postId,
      },
      attributes: {
        include: [
          [
            Sequelize.literal(`(
          SELECT COUNT(*)::int
          FROM "comments" AS "replies"
          WHERE "replies"."parentId" = "CommentModel"."id"
        )`),
            'repliesCount',
          ]
        ],
      },
      include: [
        { model: UserModel, as: "author", attributes: ["id", 'username', 'firstName', 'lastName'] },
      ]
    });
  }

  async editComment(id: string, content: string) {
    const comment = await commentRepository.getCommentById(id);

    if (!comment) {
      throw ApiError.BadRequest("Comment not found");
    }

    comment.content = content;
    await comment.save();

    return comment;
  }

  async deleteComment(id: string) {
    if (!id) {
      throw ApiError.BadRequest("Comment not found");
    }

    return await commentRepository.deleteComment(id);
  }
}

export default new CommentService();
