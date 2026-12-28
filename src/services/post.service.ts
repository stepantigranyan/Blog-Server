import {Op, Sequelize} from "sequelize";

import postRepository from "@repositories/post.repository.js";

import { PostCreationAttributes } from "@models/post.model.js";

import { v4 } from "uuid";
import { createSlug } from "@shared/utils/index.js";

import ApiError from "@shared/errors/ApiError.js";
import {sequelize, UserModel} from "@/models/index.js";
import { SORT_TYPES, SORT_VARIANTS } from "@lib/consts.js";
import { PostLikeModel } from "@models/postLike.model.js";
import { CommentModel } from "@models/comment.model.js";

class PostService {
  async create(
    userId: string,
    postCreationData: Omit<PostCreationAttributes, "slug">,
  ) {
    const slug = createSlug(v4(), postCreationData.title);
    return await postRepository.create(userId, { slug, ...postCreationData });
  }

  async getOne(slug: string, userId?: string) {
    return await postRepository.getOne({
      where: { slug },
      attributes: {
        include: [
          [
            Sequelize.literal(`(
          SELECT COUNT(*)::int
          FROM "${PostLikeModel.getTableName()}" AS "likes"
          WHERE "likes"."postId" = "PostModel"."id"
        )`),
            "likesCount",
          ],
          [
            Sequelize.literal(`(
          SELECT COUNT(*)::int
          FROM "${CommentModel.getTableName()}" AS "comments"
          WHERE "comments"."postId" = "PostModel"."id"
        )`),
            "commentsCount",
          ],
          userId
              ? [
                Sequelize.literal(`EXISTS (
        SELECT 1
        FROM "${PostLikeModel.getTableName()}" AS "likes"
        WHERE "likes"."postId" = "PostModel"."id"
          AND "likes"."userId" = ${sequelize.escape(userId)}
      )`),
                "isLiked",
              ]
              : [Sequelize.literal("false"), "isLiked"]
        ],
      },
      include: [
        {
          model: UserModel,
          as: "author",
          attributes: ["username", "id", "firstName", "lastName"],
        },
      ],
      rejectOnEmpty: ApiError.NotFound(`Post with id '${slug}' not found`),
    });
  }

  async getMy(id: string) {
    return await postRepository.getAll({ where: { userId: id } });
  }

  async getAll(
    limit: number,
    offset: number,
    sort: SORT_TYPES,
    userId: string,
    content?: string,
    withFollowers?: boolean,
  ) {
    const validSort =
      sort && SORT_VARIANTS.includes(sort as SORT_TYPES) ? sort : "DESC";

    const cleanUserId =
        userId && userId !== "undefined" && userId !== "null" ? userId : undefined;

    const cleanContent =
        content &&
        content !== "undefined" &&
        content !== "null" &&
        content.trim().length > 0
            ? content.trim()
            : undefined;

    return await postRepository.getAllAndCount({
      logging: console.log,
      limit,
      offset,
      ...(cleanUserId ? { subQuery: false } : {}),
      attributes: {
        include: [
          [
            Sequelize.literal(`(
          SELECT COUNT(*)::int
          FROM "${PostLikeModel.getTableName()}" AS "likes"
          WHERE "likes"."postId" = "PostModel"."id"
        )`),
            "likesCount",
          ],
          [
            Sequelize.literal(`(
          SELECT COUNT(*)::int
          FROM "${CommentModel.getTableName()}" AS "comments"
          WHERE "comments"."postId" = "PostModel"."id"
        )`),
            "commentsCount",
          ],
          cleanUserId
              ? [
                Sequelize.literal(`EXISTS (
        SELECT 1
        FROM "${PostLikeModel.getTableName()}" AS "likes"
        WHERE "likes"."postId" = "PostModel"."id"
          AND "likes"."userId" = ${sequelize.escape(cleanUserId)}
      )`),
                "isLiked",
              ]
              : [Sequelize.literal("false"), "isLiked"]
        ],
      },

      where:
          cleanContent
              ? {
                [Op.or]: [
                  { title: { [Op.iLike]: `%${cleanContent}%` } },
                  { "$author.username$": { [Op.iLike]: `%${cleanContent}%` } },
                ],
              }
              : {},

      order: [["createdAt", validSort]],

      include: [
        {
          model: UserModel,
          as: "author",
          attributes: ["username", "id", "firstName", "lastName"],
          required: Boolean(cleanUserId),
          include: withFollowers ? [
            {
              model: UserModel,
              as: "followers",
              attributes: [],
              through: { attributes: [] },
              where: { id: cleanUserId },
              required: true,
            },
          ] : []
        },
      ],
    });
  }

  async edit(
    slug: string,
    userId: string,
    postEditingData: Partial<PostCreationAttributes>,
  ) {
    const existingPost = await postRepository.getOne({
      where: { slug },
      include: {
        model: UserModel,
        as: "author",
        where: { id: userId },
      },
      rejectOnEmpty: ApiError.NotFound(`Cannot edit post '${slug}'`),
    });

    return await postRepository.edit(existingPost!, postEditingData);
  }

  async delete(slug: string) {
    return await postRepository.delete({
      where: { slug },
    });
  }
}

export default new PostService();
