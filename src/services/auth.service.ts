import bcrypt from "bcryptjs";

import {Op} from "sequelize";

import userRepository from "@repositories/user.repository.js";
import tokenRepository from "@repositories/token.repository.js";

import {UserCreationAttributes} from "@models/user.model.js";
import { UserTokenDto, UserInfoDto } from "@/dtos/user.dto.js";

import jwtService, {Tokens} from '@shared/jwt/index.js'
import ApiError from "@shared/errors/ApiError.js";

export interface RegistrationAttributes extends UserCreationAttributes {}
export interface LoginAttributes extends Omit<UserCreationAttributes, 'username'> {}
export interface AuthResponse {
    tokens: Tokens;
    user: UserInfoDto;
}

class AuthService {
    async registration(registrationData: RegistrationAttributes) {
        const candidate = await userRepository.getOne({ where: { email: registrationData.email }, rejectOnEmpty: false});

        if (candidate) {
            throw ApiError.Conflict('A user with the provided email already exists.')
        }

        const hashedPassword = await bcrypt.hash(registrationData.password, 5);

        const newUser = await userRepository.create({...registrationData, password: hashedPassword});
        const userDto = new UserTokenDto(newUser);
        const info = new UserInfoDto(newUser)

        const tokens = jwtService.generateTokens({...userDto});
        await tokenRepository.create(userDto.id, tokens.refreshToken);

        return {
            tokens: tokens,
            user: info,
        } as AuthResponse;
    }

    async login(loginData: LoginAttributes) {
        const owner = await userRepository.getOne({ where: { email: loginData.email }, rejectOnEmpty: ApiError.NotFound('Incorrect username or password.') });
        const match = await bcrypt.compare(loginData.password, owner.password);

        if (!match) {
            throw ApiError.NotFound('Invalid username or password.');
        }

        const userDto = new UserTokenDto(owner);
        const info = new UserInfoDto(owner);

        const tokens = jwtService.generateTokens({...userDto});

        await tokenRepository.delete({ where: {
            id: userDto.id,
                expiresIn: {
                    [Op.lt]: new Date(),
                }
            }
        });

        await tokenRepository.create(userDto.id, tokens.refreshToken);

        return {
            tokens: tokens,
            user: info,
        } as AuthResponse;
    }

    async logout(refreshToken: string) {
        if (!refreshToken) {
            throw ApiError.Unauthorized('Unauthorized');
        }

        await tokenRepository.delete({ where: { refreshToken } });
    }

    async refresh(refreshToken: string) {
        if (!refreshToken) {
            throw ApiError.Unauthorized('Unauthorized. 2');
        }

        const oldRefreshToken = await tokenRepository.getOneByToken(refreshToken);

        if (!oldRefreshToken) {
            throw ApiError.Unauthorized('Unauthorized. 3');
        }

        const userData = jwtService.validateToken(refreshToken);

        if (!userData) {
            throw ApiError.Unauthorized('Unauthorized. 4');
        }

        if (userData.id !== oldRefreshToken.userId) {
            throw ApiError.Unauthorized('Unauthorized. 5');
        }

        const existingUser = (await userRepository.getOneById(userData.id))!;
        const userDto = new UserTokenDto(existingUser);
        const info = new UserInfoDto(existingUser);

        const tokens = jwtService.generateTokens({...userDto});
        await tokenRepository.update(oldRefreshToken, tokens.refreshToken);

        return {
            tokens: tokens,
            user: info,
        } as AuthResponse;
    }
}

export default new AuthService();