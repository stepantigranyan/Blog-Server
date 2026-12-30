import {ChatMemberModel, ChatModel, MessageModel, UserModel,} from "@/models/index.js";
import {FindAndCountOptions, literal, Op, Transaction} from "sequelize";

class ChatRepository {
    async createChat(
        type: "DIRECT" | "GROUP" = "DIRECT",
        title?: string,
        transaction?: Transaction,
    ) {
        return await ChatModel.create(
            {
                type,
                title: title ?? null,
            },
            { transaction },
        );
    }

    async addMembers(
        chatId: string,
        userIds: string[],
        transaction?: Transaction,
    ) {
        const records = userIds.map((userId) => ({
            chatId,
            userId,
        }));

        return await ChatMemberModel.bulkCreate(records, {
            ignoreDuplicates: true,
            transaction,
        });
    }

    async updateLastReadMessage(
        chatId: string,
        oldLastReadMessageId: string,
        newLastReadMessageId: string | null,
        transaction?: Transaction,
    ) {
        await ChatModel.update({
            lastMessageId: newLastReadMessageId,
        }, {
            where: {
                id: chatId,
                lastMessageId: oldLastReadMessageId
            },
            transaction
        })

        await ChatMemberModel.update(
            { lastReadMessageId: newLastReadMessageId },
            {
                where: {
                    chatId,
                    lastReadMessageId: oldLastReadMessageId,
                },
            }
        );
    }

    async findByIdWithMembers(chatId: string) {
        return ChatModel.findByPk(chatId, {
            include: [
                {
                    model: ChatMemberModel,
                    as: "members",
                    include: [
                        {
                            model: UserModel,
                            as: "user",
                            attributes: ["id", "username",],
                        },
                    ],
                },
                {
                    model: MessageModel,
                    as: "lastMessage",
                    required: false,
                },
            ],
        });
    }

    async findDirectChatBetweenUsers(userAId: string, userBId: string) {
        const memberships = await ChatMemberModel.findAll({
            attributes: ["chatId"],
            where: {
                userId: { [Op.in]: [userAId, userBId] },
            },
            include: [
                {
                    model: ChatModel,
                    as: "chat",
                    attributes: [],
                    where: { type: "DIRECT" },
                },
            ],
            group: ["chatId"],
            having: literal("COUNT(DISTINCT \"ChatMemberModel\".\"userId\") = 2"),
        });

        if (!memberships.length) {
            return null;
        }

        return await this.getChatById(memberships[0].chatId);
    }

    async getUserChats(
        userId: string,
        findAndCountOptions?: FindAndCountOptions,
    ) {
        return await ChatMemberModel.findAndCountAll({
            ...findAndCountOptions,
            where: { userId },
            distinct: true,
            subQuery: false,
            attributes: [
                "id",
                "userId",
                "chatId",
                "lastReadMessageId",
                [
                    literal(`(
                    SELECT COUNT(*)::int
                    FROM "messages" AS m
                    WHERE m."chatId" = "ChatMemberModel"."chatId"
                    AND m."senderId" != :userId
                    AND (
                        "ChatMemberModel"."lastReadMessageId" IS NULL
                        OR m."createdAt" > (
                            SELECT lm."createdAt"
                            FROM "messages" AS lm
                            WHERE lm."id" = "ChatMemberModel"."lastReadMessageId"
                        )
                    )
                )`),
                    "unreadCount",
                ],
            ],
            include: [
                {
                    model: ChatModel,
                    as: "chat",
                    required: true,
                    include: [
                        {
                            model: ChatMemberModel,
                            as: "members",
                            attributes: ["id", "userId"],
                            include: [
                                {
                                    model: UserModel,
                                    as: "user",
                                    attributes: ["id", "username"],
                                },
                            ],
                        },
                        {
                            model: MessageModel,
                            as: "lastMessage",
                            include: [
                                {
                                    model: UserModel,
                                    as: "sender",
                                    attributes: ["id", "username"],
                                },
                            ],
                        },
                    ],
                },
            ],
            order: [[{ model: ChatModel, as: 'chat' }, 'updatedAt', 'DESC']],            replacements: { userId },
        });
    }

    async getChatLastMessage(chatId: string, transaction?: Transaction) {
        return await ChatModel.findByPk(chatId, {
            include: [
                {
                    model: MessageModel,
                    as: "lastMessage",
                }
            ],
            transaction,
        });
    }

    async getChatById(id: string) {
        return await ChatModel.findByPk(id, {
            include: [
                {
                    model: ChatMemberModel,
                    as: "members",
                    include: [
                        {
                            model: UserModel,
                            as: "user",
                            attributes: ["id", "username"],
                        },
                    ],
                },
                {
                    model: MessageModel,
                    as: "lastMessage",
                    include: [
                        {
                            model: UserModel,
                            as: "sender",
                            attributes: ["id", "username"],
                        },
                    ],
                },
            ],
        });
    }

    async isUserMember(chatId: string, userId: string) {
        return await ChatMemberModel.findOne({
            where: {chatId, userId},
            attributes: ["id", "lastReadMessageId"],
        });
    }

    async deleteChat(id: string, transaction?: Transaction) {
        return await ChatModel.destroy({
            where: { id },
            transaction,
        });
    }
}

export default new ChatRepository();