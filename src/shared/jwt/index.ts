import jwt from 'jsonwebtoken';

import UserDto from "@/dtos/user.dto.js";

export interface Tokens {
    accessToken: string;
    refreshToken: string;
}

class JWTService {
    generateTokens(payload: UserDto) {
        const accessToken = jwt.sign(payload, process.env.JWT_SECRET!, {
            expiresIn: '10m',
        });

        const refreshToken = jwt.sign(payload, process.env.JWT_SECRET!, {
            expiresIn: '30m',
        });

        return { accessToken, refreshToken } as Tokens;
    }

    validateToken(token: string) {
        try {
            return jwt.verify(token, process.env.JWT_SECRET!) as UserDto;
        } catch (error) {
            return null;
        }
    }
}

export default new JWTService();