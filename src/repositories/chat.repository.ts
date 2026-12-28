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
                    where: { type: "direct" },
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
        return await ChatModel.findAndCountAll({
            ...findAndCountOptions,
            distinct: true,
            include: [
                {
                    model: ChatMemberModel,
                    as: "members",
                    where: { userId },
                    attributes: ["id", "userId", "lastReadMessageId"],
                },
                {
                    model: ChatMemberModel,
                    as: "members",
                    required: false,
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
                ...(Array.isArray(findAndCountOptions?.include)
                    ? findAndCountOptions.include
                    : []),
            ],
            order: [["updatedAt", "DESC"]],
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