import {PostLikeModel} from "@models/postLike.models.js";

class PostLikeRepository {
    async like(userId: string, postId: string) {
        return await PostLikeModel.create({userId, postId});
    }

    async removeLike(userId: string, postId: string) {
        await PostLikeModel.destroy({ where: { userId, postId } });
    }
}

export default new PostLikeRepository();