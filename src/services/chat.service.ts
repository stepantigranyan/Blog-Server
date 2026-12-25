import chatRepository from "@repositories/chat.repository.js";
import userRepository from "@repositories/user.repository.js";
import ApiError from "@shared/errors/ApiError.js";
import {ChatModel, UserModel} from "@/models/index.js";
import {Op} from "sequelize";

class ChatService {
    async createChat(user1Id: string, user2Id: string) {
        const user2 = await userRepository.getOneById(user2Id);

        if (!user2) {
            throw ApiError.NotFound('User does not exist');
        }

        const existingChat = await chatRepository.findChat(user1Id, user2Id);

        if (existingChat) {
            return existingChat;
        }

        return await chatRepository.createPrivateChat(user1Id, user2Id);
    }

    async getChats(userId: string, offset: number) {return await chatRepository.getChats({
        limit: 10,
        offset,
        where: { userId },
        attributes: [],
        include: [
            {
                model: ChatModel,
                as: "chat",
                attributes: ["id", "title", "isGroup"],
                include: [
                    {
                        model: UserModel,
                        as: "members",
                        attributes: ["id", "username", "firstName", "lastName"],
                        where: {
                            id: { [Op.ne]: userId },
                        },
                        required: false,
                        through: { attributes: [] },
                    },
                ],
            },
        ],
    });
    }
}

export default new ChatService();