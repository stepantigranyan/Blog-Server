import bcrypt from "bcryptjs";

import userRepository from "@repositories/user.repository.js";
import ApiError from "@shared/errors/ApiError.js";
import {UserInfoDto, UserTokenDto} from "@/dtos/user.dto.js";
import jwtService, {Tokens} from "@shared/jwt/index.js";
import tokenRepository from "@repositories/token.repository.js";

export interface UserResponse {
    tokens: Tokens,
    user: UserInfoDto,
}

class UserService {
    async getAll(limit: number, offset: number, username?: string) {
        return await userRepository.getAllAndCount({
            limit,
            offset,

            where: username ? { username } : {},
            order: [['username', 'ASC']],
        })
    }

    async getOne(id: string) {
        return await userRepository.getOneById(id, {
            attributes: ['id', 'email', 'username'],
            rejectOnEmpty: ApiError.NotFound(`User with id '${id}' not found`),
        });
    }

    async editPassword(id: string, oldPassword: string, newPassword: string) {
        const user = await userRepository.getOneById(id, {
            rejectOnEmpty: ApiError.NotFound(`User with id '${id}' not found`),
        });

        const match = await bcrypt.compare(newPassword, user!.password);

        if (!match) {
            throw ApiError.BadRequest("Wrong password");
        }
    }

    async editUsername(id: string, oldUsername: string, username: string, refreshToken: string) {
        const oldToken = await tokenRepository.getOneByToken(refreshToken);

        if (!oldToken) {
            throw ApiError.NotFound(`User with id '${id}' not found`);
        }

        const user = await userRepository.getOneById(id, {
            rejectOnEmpty: ApiError.NotFound(`User with id '${id}' not found`)
        });

        const decoded = jwtService.validateToken(refreshToken);

        if (!decoded) {
            throw ApiError.NotFound(`User with id '${id}' not found`);
        }

        if (decoded.username !== user!.username) {
            throw ApiError.NotFound(`User with id '${id}' not found`);
        }

        user!.username = username;

        await user!.save();

        const userDto = new UserTokenDto(user!);
        const info = new UserInfoDto(user!);

        const tokens = jwtService.generateTokens({ ...userDto });
        await tokenRepository.update(oldToken!, tokens.refreshToken);

        return {
            tokens: tokens,
            user: info,
        } as UserResponse;
    }

    async deleteUser() {

    }
}

export default new UserService();