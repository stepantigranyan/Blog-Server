import { Request, Response, NextFunction } from "express";

import jwtService from "@shared/jwt/index.js";

const checkIsAuthorized = (req: Request, res: Response, next: NextFunction) => {
    try {
        let accessToken: string | undefined;

        const authorization = req.headers.authorization;
        if (authorization?.startsWith("Bearer ")) {
            accessToken = authorization.split(" ")[1];
        } else if (req.cookies?.accessToken) {
            accessToken = req.cookies.accessToken;
        }

        if (!accessToken) {
            return next();
        }

        const user = jwtService.validateToken(accessToken);

        if (!user) {
            return next();
        }

        req.user = user;
        next();
    } catch (error) {
        next();
    }
};

export default checkIsAuthorized;