import postLikeRepository from "@repositories/postLike.repository.js";
import userRepository from "@repositories/user.repository.js";
import postRepository from "@repositories/post.repository.js";
import ApiError from "@shared/errors/ApiError.js";

class PostLikeService {
    async like(userId: string, postId: string) {
        if (userId.trim() === "" || postId.trim() === "") {
            throw ApiError.BadRequest("UserId and PostId is required");
        }

        await userRepository.getOne({ where: { id: userId }, rejectOnEmpty: ApiError.BadRequest('User doesn\'t exist') });
        await postRepository.getOne({ where: {id: postId}, rejectOnEmpty: ApiError.BadRequest('Post doesn\'t exist') });

        return await postLikeRepository.like(userId, postId);
    }

    async removeLike(userId: string, postId: string) {
        if (userId.trim() === "" || postId.trim() === "") {
            throw ApiError.BadRequest("UserId and PostId is required");
        }

        await userRepository.getOne({ where: { id: userId }, rejectOnEmpty: ApiError.BadRequest('User doesn\'t exist') });
        await postRepository.getOne({ where: {id: postId}, rejectOnEmpty: ApiError.BadRequest('Post doesn\'t exist') });

        return await postLikeRepository.removeLike(userId, postId);
    }
}

export default new PostLikeService();