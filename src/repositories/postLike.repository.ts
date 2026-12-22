import {PostLikeModel} from "@models/postLike.models.js";
import {PostModel, UserModel} from "@/models/index.js";
import {CommentModel} from "@models/comment.model.js";

class PostLikeRepository {
    async like(userId: string, postId: string) {
        return await PostLikeModel.create({userId, postId});
    }

    async removeLike(userId: string, postId: string) {
        await PostLikeModel.destroy({ where: { userId, postId } });
    }

    async getLikedPosts(userId: string, offset: number) {
        return await PostLikeModel.findAndCountAll({
            offset,
            limit: 4,
            where: { userId },
            attributes: [],
            include: [
                { model: PostModel,
                    as: 'post',
                    include: [
                        {
                            model: UserModel,
                            as: "author",
                            attributes: ['username', 'id']
                        },
                        {
                            model: PostLikeModel,
                            as: 'likes',
                        },
                        {
                            model: CommentModel,
                            as: 'comments',
                        }
                    ] },
            ]
        });
    }
}

export default new PostLikeRepository();