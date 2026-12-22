import {CommentAttributes, CommentModel} from "@models/comment.model.js";
import {UserModel} from "@/models/index.js";
import {FindAndCountOptions} from "sequelize";

class CommentRepository {
    async createComment(content: string, userId: string, postId: string, parentId?: string) {
        if (!postId) {
            return await CommentModel.create({ userId, postId, content });
        }

        return await CommentModel.create({ userId, postId, content, parentId });
    }

    async getComments(findAndCountOptions: FindAndCountOptions<CommentAttributes>) {
        return await CommentModel.findAndCountAll(findAndCountOptions);
    }

    async getCommentById(id: string) {
        return await CommentModel.findByPk(id, {
            include: [
                { model: CommentModel, as: "parent" },
            ],
        })
    }

    async deleteComment(id: string) {
        const comment =  await CommentModel.destroy({ where: { id } });
        console.log(comment);
        return comment;
    }
}

export default new CommentRepository();