import jwt from 'jsonwebtoken';

import { UserTokenDto } from "@/dtos/user.dto.js";

export interface Tokens {
    accessToken: string;
    refreshToken: string;
}

class JWTService {
    generateTokens(payload: UserTokenDto) {
        const accessToken = jwt.sign(payload, process.env.JWT_SECRET!, {
            expiresIn: '10m',
        });

        const refreshToken = jwt.sign(payload, process.env.JWT_SECRET!, {
            expiresIn: '30d',
        });

        return { accessToken, refreshToken } as Tokens;
    }

    validateToken(token: string) {
        try {
            return jwt.verify(token, process.env.JWT_SECRET!) as UserTokenDto;
        } catch (error) {
            return null;
        }
    }
}

export default new JWTService();