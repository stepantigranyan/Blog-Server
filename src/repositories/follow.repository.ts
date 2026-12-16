import { FollowModel } from "@/models/index.js";

class FollowRepository {
    async getFollowings(followerId: string){
        return await FollowModel.findAll({where: {followerId}});
    }

    async subscribe(followerId: string, followingId: string){
        await FollowModel.create({ followerId, followingId });
    }

    async unsubscribe(followerId: string, followingId: string){
        await FollowModel.destroy({ where: { followerId, followingId } });
    }

    async checkIsFollowing(followerId: string, followingId: string){
        const follower = await FollowModel.findOne({ where: { followerId, followingId } });
        return !!follower;
    }
}

export default new FollowRepository();