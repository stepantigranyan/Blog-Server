import { ChatModel, ChatMemberModel, UserModel, MessageModel } from "@/models/index.js";
import { FindAndCountOptions, Op, Transaction } from "sequelize";

class MessageRepository {
    async createMessage(
        chatId: string,
        senderId: string,
        content: string,
        transaction?: Transaction,
    ) {
        const message = await MessageModel.create(
            {
                chatId,
                senderId,
                content,
            },
            { transaction },
        );

        await ChatModel.update(
            { lastMessageId: message.id },
            { where: { id: chatId }, transaction },
        );

        await ChatMemberModel.update(
            { lastReadMessageId: message.id },
            { where: { chatId, userId: senderId }, transaction },
        );

        return message;
    }

    async getMessages(
        findAndCountOptions: FindAndCountOptions,
    ) {
        return await MessageModel.findAndCountAll({
            ...findAndCountOptions,
            order: [['createdAt', 'DESC']],
            include: [
                {
                    model: UserModel,
                    as: "sender",
                    attributes: ["id", "username"],
                },
                ...(Array.isArray(findAndCountOptions.include)
                    ? findAndCountOptions.include
                    : []),
            ],
        });
    }

    async getMessageById(id: string) {
        return await MessageModel.findByPk(id, {
            include: [
                {
                    model: UserModel,
                    as: "sender",
                    attributes: ["id", "username"],
                },
            ],
        });
    }

    async updateMessage(id: string, content: string) {
        const [updatedCount, updatedMessages] = await MessageModel.update(
            { content },
            { where: { id }, returning: true },
        );

        return updatedCount > 0 ? updatedMessages[0] : null;
    }

    async deleteMessage(id: string, transaction?: Transaction) {
        return await MessageModel.destroy({
            where: { id },
            transaction,
        });
    }

    async getPreviousMessage(chatId: string, createdAt: Date, excludeMessageId: string, transaction?: Transaction) {
        return await MessageModel.findOne({
            where: {
                chatId,
                id: { [Op.ne]: excludeMessageId },
                createdAt: { [Op.lte]: createdAt },
            },
            order: [
                ['createdAt', 'DESC'],
                ['id', 'DESC'],
            ],
            transaction
        });
    }

    async markAsRead(
        chatId: string,
        userId: string,
        lastReadMessageId: string,
    ) {
        const [updatedCount] = await ChatMemberModel.update(
            { lastReadMessageId },
            { where: { chatId, userId } },
        );

        return updatedCount > 0;
    }

    async getUnreadCount(
        chatId: string,
        senderId: string,
        lastReadMessageId: string | null,
    ) {
        if (!lastReadMessageId) {
            return await MessageModel.count({
                where: {
                    chatId,
                    senderId: { [Op.ne]: senderId },
                },
            });
        }

        const lastReadMessage = await MessageModel.findByPk(lastReadMessageId, {
            attributes: ["createdAt"],
        });

        if (!lastReadMessage) {
            return await MessageModel.count({
                where: {
                    chatId,
                    senderId: { [Op.ne]: senderId },
                },
            });
        }

        return await MessageModel.count({
            where: {
                chatId,
                senderId: { [Op.ne]: senderId },
                createdAt: { [Op.gt]: lastReadMessage.createdAt },
            },
        });
    }
}

export default new MessageRepository();