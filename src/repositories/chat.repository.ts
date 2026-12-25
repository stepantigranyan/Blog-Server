import {ChatModel, ChatMembersModel, sequelize} from "@/models/index.js";
import {Op, literal, FindAndCountOptions} from "sequelize";

class ChatRepository {
    async createPrivateChat(user1Id: string, user2Id: string) {
        return await sequelize.transaction(async (t) => {
            const chat = await ChatModel.create(
                { isGroup: false },
                { transaction: t }
            );

            await ChatMembersModel.bulkCreate(
                [
                    { chatId: chat.id, userId: user1Id },
                    { chatId: chat.id, userId: user2Id },
                ],
                { transaction: t }
            );

            return chat;
        });


    }

    async findChat(user1Id: string, user2Id: string) {
        return await ChatModel.findOne({
            where: { isGroup: false },
            include: [
                {
                    model: ChatMembersModel,
                    as: "chatMembers",
                    where: {
                        userId: { [Op.in]: [user1Id, user2Id] },
                    },
                    attributes: [],
                },
            ],
            group: ["ChatModel.id"],
            having: literal(`COUNT(DISTINCT "chatMembers"."userId") = 2`),
            subQuery: false,
        });
    }

    async getChats(findAndCountOptions: FindAndCountOptions) {
        return await ChatMembersModel.findAndCountAll(findAndCountOptions);
    }

}

export default new ChatRepository();