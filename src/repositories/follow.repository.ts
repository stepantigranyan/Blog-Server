import { FollowModel } from "@/models/index.js";

class FollowRepository {
    async subscribe(followerId: string, followingId: string){
        await FollowModel.create({ followerId, followingId });
    }

    async unsubscribe(followerId: string, followingId: string){
        await FollowModel.destroy({ where: { followerId, followingId } });
    }
}

export default new FollowRepository();