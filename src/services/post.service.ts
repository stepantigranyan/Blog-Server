import { Op } from "sequelize";

import postRepository from '@repositories/post.repository.js';

import {PostCreationAttributes} from '@models/post.model.js';

import { v4 } from 'uuid';
import { createSlug } from '@shared/utils/index.js';

import ApiError from '@shared/errors/ApiError.js';
import {UserModel} from "@/models/index.js";

class PostService {
    async create(userId: string, postCreationData: Omit<PostCreationAttributes, 'slug'>) {
        const slug = createSlug(v4(), postCreationData.title);
        return await postRepository.create(userId, { slug, ...postCreationData });
    }

    async getOne(slug: string) {
        return await postRepository.getOne({
            where: { slug },
            include: [{model: UserModel, as: 'author', attributes: ['username']}],
            rejectOnEmpty: ApiError.NotFound(`Post with id '${slug}' not found`)
        });
    }

    async getMy(id: string) {
        return await postRepository.getAll({ where: { userId: id } });
    }

    async getAllAndCount(limit: number, offset: number, content?: string) {
        if (content && content.trim().length > 0) {
            return await postRepository.getAllAndCount({
                limit,
                offset,
                where: {
                    [Op.or]: {
                        title: { [Op.iLike]: `%${content}%` },
                        description: { [Op.iLike]: `%${content}%` },
                    }
                },
                include: [{ model: UserModel, as: 'author', attributes: ['id', 'username'] }],
            });
        }

        return await postRepository.getAllAndCount({
            limit,
            offset,
            include: [{model: UserModel, as: 'author', attributes: ['id', 'username']}],
        });
    }

    async edit(id: string, userId: string, postEditingData: Partial<PostCreationAttributes>) {
        const existingPost = await postRepository.getOneById(id, {
            include: {
                model: UserModel,
                as: 'author',
                where: { id: userId }
            },
            rejectOnEmpty: ApiError.NotFound(
                `Cannot edit post '${id}'`
            )
        });

        return await postRepository.edit(existingPost!, postEditingData);
    }

    async delete(id: string) {
        return await postRepository.delete({
            where: { id },
        });
    }
}

export default new PostService();
