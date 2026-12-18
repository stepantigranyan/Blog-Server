import sequelize from "@config/db/index.js";
import { UserModel } from "@/models/user.model.js";
import { PostModel } from "@/models/post.model.js";
import { PostLikeModel } from "@models/postLike.models.js";
import { TokenModel } from "@/models/token.model.js";
import { FollowModel } from "@models/follow.model.js";

UserModel.hasMany(PostModel, {
  foreignKey: "userId",
  as: "posts",
  onDelete: "CASCADE",
});
PostModel.belongsTo(UserModel, { foreignKey: "userId", as: "author" });

UserModel.hasMany(PostLikeModel, { foreignKey: "userId", as: "liked", onDelete: "CASCADE" });
PostLikeModel.belongsTo(UserModel, { foreignKey: "userId", as: "user" });

PostModel.hasMany(PostLikeModel, { foreignKey: "postId", as: "likes", onDelete: "CASCADE" });
PostLikeModel.belongsTo(PostModel, { foreignKey: "postId", as: "post" });

UserModel.hasMany(TokenModel, {
  foreignKey: "userId",
  as: "tokens",
  onDelete: "CASCADE",
});
TokenModel.belongsTo(UserModel, { foreignKey: "userId" });

UserModel.belongsToMany(UserModel, {
  through: FollowModel,
  as: "followers",
  foreignKey: "followingId",
  otherKey: "followerId",
});

UserModel.belongsToMany(UserModel, {
  through: FollowModel,
  as: "followings",
  foreignKey: "followerId",
  otherKey: "followingId",
});

export { sequelize, UserModel, PostModel, TokenModel, FollowModel };
