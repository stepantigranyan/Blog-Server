import { Op } from "sequelize";

import postRepository from "@repositories/post.repository.js";

import { PostCreationAttributes } from "@models/post.model.js";

import { v4 } from "uuid";
import { createSlug } from "@shared/utils/index.js";

import ApiError from "@shared/errors/ApiError.js";
import { UserModel } from "@/models/index.js";
import {SORT_VARIANTS} from "@lib/consts.js";

class PostService {
  async create(
    userId: string,
    postCreationData: Omit<PostCreationAttributes, "slug">,
  ) {
    const slug = createSlug(v4(), postCreationData.title);
    return await postRepository.create(userId, { slug, ...postCreationData });
  }

  async getOne(slug: string) {
    return await postRepository.getOne({
      where: { slug },
      include: [{ model: UserModel, as: "author", attributes: ["username"] }],
      rejectOnEmpty: ApiError.NotFound(`Post with id '${slug}' not found`),
    });
  }

  async getMy(id: string) {
    return await postRepository.getAll({ where: { userId: id } });
  }

  async getAll(limit: number, offset: number, content?: string, sort?: string) {
      return await postRepository.getAllAndCount({
        limit,
        offset,

        where: (content && content.trim().length > 0) ? {
            [Op.or]: [
              { title: { [Op.iLike]: `%${content}%` } },
              { '$author.username$': { [Op.iLike]: `%${content}%` } },
            ],
          } : {},

        order: sort && !SORT_VARIANTS.includes(sort) ? ['createdAt', 'DESC']
            : sort === 'DATE_DESC' || sort === 'DATE_ASC' ? [['createdAt', sort?.split('_')[1]]]
                :  [['title', sort]]
        ,

        include: [
          {
            model: UserModel,
            as: "author",
            attributes: ["id", "username"],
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
