import { FollowModel } from "@/models/index.js";
import {FindAndCountOptions} from "sequelize";

class FollowRepository {
  async subscribe(followerId: string, followingId: string) {
    await FollowModel.create({ followerId, followingId });
  }

  async unsubscribe(followerId: string, followingId: string) {
    await FollowModel.destroy({ where: { followerId, followingId } });
  }

  async checkFollow(ownerId: string, userId: string) {
    return FollowModel.findOne({ where: { followerId: ownerId, followingId: userId } });
  }

  async getUsers(findAllOptions: FindAndCountOptions) {
    return await FollowModel.findAll(findAllOptions);
  }
}

export default new FollowRepository();
