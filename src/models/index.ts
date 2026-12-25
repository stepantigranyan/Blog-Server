import sequelize from "@config/db/index.js";
import { UserModel } from "@/models/user.model.js";
import { PostModel } from "@/models/post.model.js";
import { PostLikeModel } from "@models/postLike.model.js";
import { TokenModel } from "@/models/token.model.js";
import { FollowModel } from "@models/follow.model.js";
import { CommentModel } from "@/models/comment.model.js";
import { ChatModel } from "@models/chat.model.js";
import { ChatMembersModel} from "@models/chatMembers.model.js";
import { MessageModel } from "@models/message.model.js";

UserModel.hasMany(PostModel, {
  foreignKey: "userId",
  as: "posts",
  onDelete: "CASCADE",
});
PostModel.belongsTo(UserModel, { foreignKey: "userId", as: "author" });

UserModel.hasMany(PostLikeModel, {
  foreignKey: "userId",
  as: "liked",
  onDelete: "CASCADE",
});
PostLikeModel.belongsTo(UserModel, { foreignKey: "userId", as: "user" });

PostModel.hasMany(PostLikeModel, {
  foreignKey: "postId",
  as: "likes",
  onDelete: "CASCADE",
});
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

UserModel.hasMany(CommentModel, {
  foreignKey: "userId",
  as: "comments",
  onDelete: "CASCADE",
});
CommentModel.belongsTo(UserModel, { foreignKey: "userId", as: "author" });

PostModel.hasMany(CommentModel, {
  foreignKey: "postId",
  as: "comments",
  onDelete: "CASCADE",
});
CommentModel.belongsTo(PostModel, { foreignKey: "postId", as: "post" });

CommentModel.hasMany(CommentModel, {
  foreignKey: "parentId",
  as: "replies",
  onDelete: "CASCADE",
});
CommentModel.belongsTo(CommentModel, { foreignKey: "parentId", as: "parent" });

UserModel.belongsToMany(ChatModel, {
  through: ChatMembersModel,
  foreignKey: "userId",
  otherKey: "chatId",
  as: "chats",
});

ChatModel.belongsToMany(UserModel, {
  through: ChatMembersModel,
  foreignKey: "chatId",
  otherKey: "userId",
  as: "members",
});

ChatModel.hasMany(ChatMembersModel, { foreignKey: "chatId", as: "chatMembers" });
ChatMembersModel.belongsTo(ChatModel, { foreignKey: "chatId", as: "chat" });

UserModel.hasMany(ChatMembersModel, { foreignKey: "userId", as: "chatMemberships" });
ChatMembersModel.belongsTo(UserModel, { foreignKey: "userId", as: "user" });

ChatModel.hasMany(MessageModel, {
  foreignKey: "chatId",
  as: "messages",
});

MessageModel.belongsTo(ChatModel, {
  foreignKey: "chatId",
  as: "chat",
});

UserModel.hasMany(MessageModel, {
  foreignKey: "senderId",
  as: "sentMessages",
});

MessageModel.belongsTo(UserModel, {
  foreignKey: "senderId",
  as: "sender",
});

export { sequelize, UserModel, PostModel, TokenModel, FollowModel, ChatModel, MessageModel, ChatMembersModel };
