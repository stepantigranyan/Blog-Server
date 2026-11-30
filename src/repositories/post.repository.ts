import {
    DestroyOptions,
    FindAndCountOptions,
    FindOptions,
    NonNullFindOptions,
} from 'sequelize';

import { PostModel } from '@/models/post.model.js';
import { PostAttributes, PostCreationAttributes } from '@/models/post.model.js';

class PostRepository {
    async create(postCreationData: PostCreationAttributes) {
        return await PostModel.create(postCreationData);
    }

    async getOne(
        id: string,
        findOneOptions?: NonNullFindOptions<PostAttributes>
    ) {
        return await PostModel.findByPk(id, findOneOptions);
    }

    async getAll(findAllOptions?: FindOptions<PostAttributes>) {
        return await PostModel.findAll(findAllOptions);
    }

    async getAllAndCount(
        findAndCountOptions: FindAndCountOptions<PostAttributes>
    ) {
        return await PostModel.findAll(findAndCountOptions);
    }

    async edit(id: string, postEditingData: Partial<PostCreationAttributes>) {
        const [cout, editetPost] =  await PostModel.update(postEditingData, {
            where: { id },
            returning: true,
        });

        return editetPost[0];
    }

    async delete(deleteOptions: DestroyOptions<PostAttributes>) {
        return await PostModel.destroy(deleteOptions);
    }
}

export default new PostRepository();
