import sequelize from "@config/db/index.js";
import { UserModel } from "@/models/user.model.js";
import { PostModel } from "@/models/post.model.js";
import { PostLikeModel } from "@models/postLike.model.js";
import { TokenModel } from "@/models/token.model.js";
import { FollowModel } from "@models/follow.model.js";
import { CommentModel } from "@/models/comment.model.js";

import { MessageModel } from "@/models/message.model.js";
import { ChatModel } from "@models/chat.model.js";
import { ChatMemberModel } from "@models/chatMember.model.js";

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
  through: ChatMemberModel,
  as: "chats",
  foreignKey: "userId",
  otherKey: "chatId",
});

ChatModel.belongsToMany(UserModel, {
  through: ChatMemberModel,
  as: "users",
  foreignKey: "chatId",
  otherKey: "userId",
});

ChatModel.hasMany(ChatMemberModel, {
  as: "members",
  foreignKey: "chatId",
});

ChatMemberModel.belongsTo(ChatModel, {
  as: "chat",
  foreignKey: "chatId",
});

UserModel.hasMany(ChatMemberModel, {
  as: "chatMemberships",
  foreignKey: "userId",
});

ChatMemberModel.belongsTo(UserModel, {
  as: "user",
  foreignKey: "userId",
});

ChatModel.hasMany(MessageModel, {
  as: "messages",
  foreignKey: "chatId",
});

MessageModel.belongsTo(ChatModel, {
  as: "chat",
  foreignKey: "chatId",
});

UserModel.hasMany(MessageModel, {
  as: "sentMessages",
  foreignKey: "senderId",
});

MessageModel.belongsTo(UserModel, {
  as: "sender",
  foreignKey: "senderId",
});

ChatModel.belongsTo(MessageModel, {
  as: "lastMessage",
  foreignKey: "lastMessageId",
});

ChatMemberModel.belongsTo(MessageModel, {
  as: "lastReadMessage",
  foreignKey: "lastReadMessageId",
});

export { sequelize, UserModel, PostModel, TokenModel, FollowModel, MessageModel, ChatModel, ChatMemberModel };
