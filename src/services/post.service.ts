import postRepository from '@repositories/post.repository.js';

import { PostAttributes, PostCreationAttributes } from '@models/post.model.js';

import { v4 } from 'uuid';
import { createSlug } from '@shared/utils/index.js';

import ApiError from '@shared/errors/ApiError.js';

class PostService {
    async create(postCreationData: Omit<PostCreationAttributes, 'slug'>) {
        const slug = createSlug(v4(), postCreationData.title);
        return await postRepository.create({ slug, ...postCreationData });
    }

    async getOne(id: string) {
        const post = await postRepository.getOne(id);

        if (post === null) {
            throw ApiError.NotFound(`Post with id '${id}' not found`);
        }

        return post;
    }

    async getAll() {
        return await postRepository.getAll();
    }

    async getAllAndCount(limit: number, offset: number) {
        return await postRepository.getAllAndCount({ limit, offset });
    }

    async update(id: string, postEditingData: Partial<PostCreationAttributes>) {
        const existingPost = await postRepository.getOne(id);

        if (existingPost === null) {
            throw ApiError.NotFound(
                `Cannot edit post: no post found with id '${id}'`
            );
        }

        return await postRepository.edit(id, postEditingData);
    }

    async delete(id: string) {
        return await postRepository.delete({
            where: { id },
        });
    }
}

export default new PostService();
