import {PostLikeAttributes, PostLikeModel} from "@models/postLike.model.js";
import { PostModel, UserModel } from "@/models/index.js";
import { CommentModel } from "@models/comment.model.js";
import {FindAndCountOptions} from "sequelize";

class PostLikeRepository {
  async like(userId: string, postId: string) {
    return await PostLikeModel.create({ userId, postId });
  }

  async removeLike(userId: string, postId: string) {
    await PostLikeModel.destroy({ where: { userId, postId } });
  }

  async getLikedPosts(findAndCountOptions: FindAndCountOptions<PostLikeAttributes>) {
    return await PostLikeModel.findAndCountAll(findAndCountOptions);
  }

  async checkLike(userId: string, postId: string) {
    const model =  await PostLikeModel.findOne({ where: { userId, postId } });

    if (!model) {
      return false;
    }

    return true;
  }
}

export default new PostLikeRepository();
