import {
    DestroyOptions,
    FindAndCountOptions,
    FindOptions,
    NonNullFindOptions,
} from 'sequelize';

import { PostModel } from '@/models/post.model.js';
import { PostAttributes, PostCreationAttributes } from '@/models/post.model.js';

class PostRepository {
    async create(userId: string, postCreationData: PostCreationAttributes, ) {
        return await PostModel.create({...postCreationData, userId });
    }

    async getOneById(
        id: string,
        findOneOptions?: Omit<NonNullFindOptions<PostAttributes>, 'where'>
    ) {
        return await PostModel.findByPk(id, findOneOptions);
    }

    async getOne(findOneOptions: NonNullFindOptions<PostAttributes>) {
        return await PostModel.findOne(findOneOptions);
    }

    async getAll(findAllOptions?: FindOptions<PostAttributes>) {
        return await PostModel.findAll(findAllOptions);
    }

    async getAllAndCount(
        findAndCountOptions: FindAndCountOptions<PostAttributes>
    ) {
        return await PostModel.findAndCountAll(findAndCountOptions);
    }

    async edit(post: PostModel, postEditingData: Partial<PostCreationAttributes>) {
        await post.update(postEditingData);
        return post;
    }

    async delete(deleteOptions: DestroyOptions<PostAttributes>) {
        return await PostModel.destroy(deleteOptions);
    }
}

export default new PostRepository();
