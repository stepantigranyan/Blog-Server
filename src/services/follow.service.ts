import followRepository from "@repositories/follow.repository.js";
import ApiError from "@shared/errors/ApiError.js";

class FollowService {
    async subscribe(followerId: string, followingId: string){
        if (!followerId.trim() && !followingId.trim()) {
            throw ApiError.BadRequest("Ids are missing");
        }

        if (followerId === followingId) {
            throw ApiError.Conflict("Users cannot follow their own account");
        }

        await followRepository.subscribe(followerId, followingId);
    }

    async unsubscribe(followerId: string, followingId: string){
        if (!followerId.trim() || !followingId.trim()){
            throw ApiError.BadRequest("Ids are missing");
        }

        if (followerId === followingId) {
            throw ApiError.Conflict("Users cannot unfollow their own account.");
        }

        await followRepository.unsubscribe(followerId, followingId);

    }
}

export default new FollowService();