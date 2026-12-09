import sequelize from "@config/db/index.js";
import { UserModel } from "@/models/user.model.js";
import { PostModel } from "@/models/post.model.js";
import { TokenModel } from "@/models/token.model.js";

UserModel.hasMany(PostModel, {
  foreignKey: "userId",
  as: "posts",
  onDelete: "CASCADE",
});
PostModel.belongsTo(UserModel, { foreignKey: "userId", as: "author" });

UserModel.hasMany(TokenModel, {
  foreignKey: "userId",
  as: "tokens",
  onDelete: "CASCADE",
});
TokenModel.belongsTo(UserModel, { foreignKey: "userId" });

export { sequelize, UserModel, PostModel, TokenModel };
