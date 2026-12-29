import chatRepository from "@repositories/chat.repository.js";
import messageRepository from "@repositories/message.repository.js";
import ApiError from "@shared/errors/ApiError.js";
import {sequelize} from "@models/index.js";

export class MessageService {
    async sendMessage(chatId: string, senderId: string, content: string,) {
        if (!content || !content.trim()) {
            throw ApiError.BadRequest('Message content cannot be empty.');
        }

        const chat = await chatRepository.getChatById(chatId);
        if (!chat) {
            throw ApiError.NotFound('Chat not found.');
        }

        const isMember = await chatRepository.isUserMember(chatId, senderId);
        if (!isMember) {
            throw ApiError.Forbidden('You are not a member of this chat.');
        }

        return await sequelize.transaction(async (transaction) => {
            return await messageRepository.createMessage(
                chatId,
                senderId,
                content.trim(),
                transaction
            );
        });
    }

    async getChatMessages(chatId: string, userId: string, limit: number = 30, offset: number = 0 ) {
        const chat = await chatRepository.getChatById(chatId);
        if (!chat) {
            throw ApiError.NotFound('Chat not found.');
        }

        const isMember = await chatRepository.isUserMember(chatId, userId);
        if (!isMember) {
            throw ApiError.Forbidden('You are not a member of this chat.');
        }

        return await messageRepository.getMessages({ limit, offset, where: { chatId } });
    }

    async editMessage(messageId: string, userId: string, content: string ) {
        if (!content || !content.trim()) {
            throw ApiError.BadRequest('Message content cannot be empty.');
        }

        const message = await messageRepository.getMessageById(messageId);
        if (!message) {
            throw ApiError.NotFound('Message not found.');
        }

        if (message.senderId !== userId) {
            throw ApiError.Forbidden('You do not have permission to edit this message.');
        }

        return await messageRepository.updateMessage(messageId, content.trim());
    }

    async deleteMessage(messageId: string, userId: string) {
        const message = await messageRepository.getMessageById(messageId);
        if (!message) {
            throw ApiError.NotFound('Message not found.');
        }

        if (message.senderId !== userId) {
            throw ApiError.Forbidden('You do not have permission to delete this message.');
        }

        const previousMessage = await messageRepository.getPreviousMessage(
            message.chatId,
            message.createdAt,
            message.id
        );




        await chatRepository.updateLastReadMessage(
            message.chatId,
            messageId,
            previousMessage ? previousMessage.id : null
        );

        await messageRepository.deleteMessage(messageId);

        return {
            success: true,
            messageId,
            chatId: message.chatId,
            newLastMessage: previousMessage || null
        };
    }

    async markMessagesAsRead(chatId: string, userId: string, lastMessageId: string) {
        const chat = await chatRepository.getChatById(chatId);
        if (!chat) {
            throw ApiError.NotFound('Chat not found.');
        }

        const isMember = await chatRepository.isUserMember(chatId, userId);
        if (!isMember) {
            throw ApiError.Forbidden('You are not a member of this chat.');
        }

        const lastMessage = await messageRepository.getMessageById(lastMessageId);

        if (!lastMessage) {
            throw ApiError.NotFound('Message not found.');
        }

        await messageRepository.markAsRead(chatId, userId, lastMessageId);
        return { success: true };
    }
}

export default new MessageService();