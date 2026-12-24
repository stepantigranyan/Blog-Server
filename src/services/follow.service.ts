import followRepository from "@repositories/follow.repository.js";
import ApiError from "@shared/errors/ApiError.js";
import {UserModel} from "@/models/index.js";

class FollowService {
  async subscribe(followerId: string, followingId: string) {
    if (!followerId.trim() && !followingId.trim()) {
      throw ApiError.BadRequest("Ids are missing");
    }

    if (followerId === followingId) {
      throw ApiError.Conflict("Users cannot follow their own account");
    }

    await followRepository.subscribe(followerId, followingId);
  }

  async unsubscribe(followerId: string, followingId: string) {
    if (!followerId.trim() || !followingId.trim()) {
      throw ApiError.BadRequest("Ids are missing");
    }

    if (followerId === followingId) {
      throw ApiError.Conflict("Users cannot unfollow their own account.");
    }

    await followRepository.unsubscribe(followerId, followingId);
  }

  async checkFollow(ownerId: string, userId: string) {
    if (!ownerId.trim() || !userId.trim()) {
      throw ApiError.BadRequest("Ids are missing");
    }

    return !!(await followRepository.checkFollow(ownerId, userId));
  }

  async getFollowers(userId: string) {
    if (!userId.trim()) {
      throw ApiError.BadRequest("Id is missing");
    }

    return await followRepository.getUsers({
      where: { followingId: userId },
      attributes: ["followerId"],
      include: [
        {
          model: UserModel,
          as: "follower",
          attributes: { exclude: ["password"] },
        },
      ],
    });
  }

  // async getFollowings(userId: string) {
  //   if (!userId.trim()) {
  //     throw ApiError.BadRequest("Id is missing");
  //   }
  //
  //   return await followRepository.getUsers(userId);
  // }
}

export default new FollowService();
