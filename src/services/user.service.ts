import bcrypt from "bcryptjs";

import userRepository from "@repositories/user.repository.js";
import tokenRepository from "@repositories/token.repository.js";

import {UserCreationAttributes} from "@models/user.model.js";
import UserDto from "@/dtos/user.dto.js";

import jwtService from '@shared/jwt/index.js'
import ApiError from "@shared/errors/ApiError.js";

export interface RegistrationAttributes extends UserCreationAttributes {}
export interface LoginAttributes extends Omit<UserCreationAttributes, 'email'> {}

class UserService {
    async registration(registrationData: RegistrationAttributes) {
        const candidate = await userRepository.getOne({ where: { username: registrationData.username }, rejectOnEmpty: false});

        if (candidate) {
            throw ApiError.Conflict('A user with the provided username already exists.')
        }

        const hashedPassword = await bcrypt.hash(registrationData.password, 5);

        const newUser = await userRepository.create({...registrationData, password: hashedPassword});
        const userDto = new UserDto(newUser);

        const tokens = jwtService.generateTokens({...userDto});
        await tokenRepository.create(userDto.id, tokens.refreshToken);

        return tokens;
    }

    async login(loginData: LoginAttributes) {
        const owner = await userRepository.getOne({ where: { username: loginData.username }, rejectOnEmpty: ApiError.NotFound('Incorrect username or password.') });
        const match = await bcrypt.compare(loginData.password, owner.password);

        if (!match) {
            throw ApiError.NotFound('Invalid username or password.');
        }

        const userDto = new UserDto(owner);

        const tokens = jwtService.generateTokens({...userDto});
        await tokenRepository.create(userDto.id, tokens.refreshToken);

        return tokens;
    }

    async logout(refreshToken: string) {
        if (!refreshToken) {
            throw ApiError.Unauthorized('Unauthorized.');
        }

        await tokenRepository.delete({ where: { refreshToken } });

    }

    async refresh(refreshToken: string) {
        if (!refreshToken) {
            throw ApiError.Unauthorized('Unauthorized.');
        }

        const oldRefreshToken = await tokenRepository.getOneByToken(refreshToken);

        if (!oldRefreshToken) {
            throw ApiError.Unauthorized('Unauthorized.');
        }

        const userData = jwtService.validateToken(refreshToken);

        if (!userData) {
            throw ApiError.Unauthorized('Unauthorized.');
        }

        if (userData.id !== oldRefreshToken.userId) {
            throw ApiError.Unauthorized('Unauthorized.');
        }

        const existingUser = (await userRepository.getOneById(userData.id))!;
        const userDto = new UserDto(existingUser);

        const tokens = jwtService.generateTokens({...userDto});
        await tokenRepository.update(oldRefreshToken, tokens.refreshToken);

        return tokens;
    }

    async check() {

    }
}

export default new UserService();