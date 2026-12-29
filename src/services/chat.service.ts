import { sequelize } from "@/models/index.js";
import chatRepository from "@/repositories/chat.repository.js";
import messageRepository from "@/repositories/message.repository.js";
import ApiError from "@shared/errors/ApiError.js";
import userRepository from "@repositories/user.repository.js";

class ChatService {
    async getOrCreateDirectChat(currentUserId: string, targetUsername: string) {
        const otherUser = (await userRepository.getOne({ where: { username: targetUsername }, rejectOnEmpty: ApiError.NotFound('User not found')}))!

        if (currentUserId === otherUser.id) {
            throw ApiError.BadRequest("You cannot create a chat with yourself.");
        }

        const existingChat = await chatRepository.findDirectChatBetweenUsers(
            currentUserId,
            otherUser.id,
        );


        if (existingChat) {
            return existingChat;
        }

        const transaction = await sequelize.transaction();

        try {
            const newChat = await chatRepository.createChat(
                "DIRECT",
                undefined,
                transaction,
            );

            await chatRepository.addMembers(
                newChat.id,
                [currentUserId, otherUser.id],
                transaction,
            );

            await transaction.commit();

            return await chatRepository.getChatById(newChat.id);
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    async createGroupChat(
        creatorId: string,
        title: string,
        memberIds: string[],
    ) {
        if (!title || !title.trim()) {
            throw ApiError.BadRequest("Group title is required.");
        }

        const uniqueMembers = Array.from(new Set([creatorId, ...memberIds]));

        if (uniqueMembers.length < 2) {
            throw ApiError.BadRequest("A group must have at least 2 members.");
        }

        const transaction = await sequelize.transaction();

        try {
            const newChat = await chatRepository.createChat(
                "GROUP",
                title.trim(),
                transaction,
            );

            await chatRepository.addMembers(newChat.id, uniqueMembers, transaction);

            await transaction.commit();

            return await chatRepository.getChatById(newChat.id);
        } catch (error) {
            if (!(transaction as any).finished) {
                await transaction.rollback();
            }
            throw error;
        }
    }

    async getUserChats(userId: string, page = 1, limit = 20) {
        const offset = (page - 1) * limit;

        const { rows: memberships, count } = await chatRepository.getUserChats(
            userId,
            { limit, offset }
        );


        const formattedChats = await Promise.all(
            memberships.map(async (membership: any) => {
                const chat = membership.chat;

                const unreadCount = await messageRepository.getUnreadCount(
                    chat.id,
                    userId,
                    membership.lastReadMessageId,
                );

                const otherMember =
                    chat.type === "DIRECT"
                        ? chat.members?.find((m: any) => m.userId !== userId)
                        : null;

                return {
                    id: chat.id,
                    type: chat.type,
                    title:
                        chat.type === "DIRECT"
                            ? otherMember?.user?.username || "Deleted User"
                            : chat.title,
                    otherUser: otherMember?.user || null,
                    lastMessage: chat.lastMessage || null,
                    lastReadMessageId: membership.lastReadMessageId,
                    unreadCount,
                    updatedAt: chat.updatedAt,
                };
            }),
        );

        return {
            chats: formattedChats,
            total: count,
            page,
            totalPages: Math.ceil(count / limit),
        };
    }

    async getChatDetails(chatId: string, userId: string) {
        const member = await chatRepository.isUserMember(chatId, userId);

        if (!member) {
            throw ApiError.Forbidden("You are not a member of this chat.");
        }

        const chat = await chatRepository.getChatById(chatId);

        if (!chat) {
            throw ApiError.NotFound("Chat not found.");
        }

        return chat;
    }

    async deleteChat(chatId: string, userId: string) {
        const member = await chatRepository.isUserMember(chatId, userId);

        if (!member) {
            throw ApiError.Forbidden("You don't have permission to delete this chat.");
        }

        await chatRepository.deleteChat(chatId);
        return { success: true };
    }
}

export default new ChatService();