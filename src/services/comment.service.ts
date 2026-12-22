import commentRepository from "@repositories/comment.repository.js";
import userRepository from "@repositories/user.repository.js";
import ApiError from "@shared/errors/ApiError.js";
import postRepository from "@repositories/post.repository.js";
import {CommentModel} from "@models/comment.model.js";
import {UserModel} from "@/models/index.js";
import commentRouter from "@routes/comment.router.js";

class CommentService {
    async createComment(content: string, userId: string, postId: string, parentId?: string) {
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

        return await commentRepository.createComment(content, userId, postId, parentId);
    }

    async getComments(postId: string, offset: number) {
        return await commentRepository.getComments({
            offset: offset ?? 0,
            limit: 5,
            where: { postId },
            distinct: true,
            include: [
                { model: CommentModel, as: "parent", required: false },
                { model: UserModel, as: 'author', required: false },
            ],
        });
    }

    async deleteComment(id: string) {

        console.log(id)

        if (!id) {
            throw ApiError.BadRequest("Comment not found");
        }

        return await commentRepository.deleteComment(id);
    }
}

export default new CommentService();