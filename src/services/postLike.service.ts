import postLikeRepository from "@repositories/postLike.repository.js";
import PostLikeRepository from "@repositories/postLike.repository.js";
import userRepository from "@repositories/user.repository.js";
import postRepository from "@repositories/post.repository.js";
import ApiError from "@shared/errors/ApiError.js";
import {PostModel, sequelize, UserModel} from "@/models/index.js";
import {PostLikeModel} from "@models/postLike.model.js";
import {CommentModel} from "@models/comment.model.js";
import {Sequelize} from "sequelize";

class PostLikeService {
  async like(userId: string, postId: string) {
    if (userId.trim() === "" || postId.trim() === "") {
      throw ApiError.BadRequest("UserId and PostId is required");
    }

    await userRepository.getOne({
      where: { id: userId },
      rejectOnEmpty: ApiError.BadRequest("User doesn't exist"),
    });
    await postRepository.getOne({
      where: { id: postId },
      rejectOnEmpty: ApiError.BadRequest("Post doesn't exist"),
    });

    return await postLikeRepository.like(userId, postId);
  }

  async removeLike(userId: string, postId: string) {
    if (userId.trim() === "" || postId.trim() === "") {
      throw ApiError.BadRequest("UserId and PostId is required");
    }

    await userRepository.getOne({
      where: { id: userId },
      rejectOnEmpty: ApiError.BadRequest("User doesn't exist"),
    });
    await postRepository.getOne({
      where: { id: postId },
      rejectOnEmpty: ApiError.BadRequest("Post doesn't exist"),
    });

    return await postLikeRepository.removeLike(userId, postId);
  }

  async getLikedPosts(userId: string | undefined, offset: number) {
    if (!userId) {
      throw ApiError.BadRequest("UserId is required");
    }

    const result = await PostLikeRepository.getLikedPosts({
      offset,
      limit: 4,
      where: { userId },
      attributes: ["id"], // <-- важно оставить id для корректной сборки include
      distinct: true,
      include: [
        {
          model: PostModel,
          as: "post",
          attributes: {
            include: [
              [
                Sequelize.literal(`(
              SELECT COUNT(*)::int
              FROM "${PostLikeModel.getTableName()}" AS "pl"
              WHERE "pl"."postId" = "post"."id"
            )`),
                "likesCount",
              ],
              [
                Sequelize.literal(`(
              SELECT COUNT(*)::int
              FROM "${CommentModel.getTableName()}" AS "c"
              WHERE "c"."postId" = "post"."id"
            )`),
                "commentsCount",
              ],
              [
                Sequelize.literal(`EXISTS (
              SELECT 1
              FROM "${PostLikeModel.getTableName()}" AS "likes"
              WHERE "likes"."postId" = "post"."id"
                AND "likes"."userId" = ${sequelize.escape(userId)}
            )`),
                "isLiked",
              ],
            ],
          },
          include: [
            {
              model: UserModel,
              as: "author",
              attributes: ["username", "id", "firstName", "lastName"],
            },
          ],
        },
      ],
    });

    const posts = result.rows.map((row: any) => row.post.get({ plain: true }));
    return { count: result.count, rows: posts };
  }

  async checkLike(userId: string, postId: string) {
    if (userId.trim() === "" || postId.trim() === "") {
      throw ApiError.BadRequest("UserId and PostId is required");
    }

    return await postLikeRepository.checkLike(userId, postId);
  }
}

export default new PostLikeService();
