import { NextFunction, Request, Response } from 'express';
import { formatFieldErrors } from "@lib/utils.js";
import ApiError from "@shared/errors/ApiError.js";
import {UsernameEditingShema, UsernameInputErrors} from "@shemas/user/username.editing.shema.js";

export const usernameValidator = (req: Request, res: Response, next: NextFunction) => {
    try {
        const username = req.body.username as string;
        const parsedUsername = UsernameEditingShema.safeParse(username);

        if (!parsedUsername.success) {
            const fieldError = formatFieldErrors(parsedUsername.error) as UsernameInputErrors;
            return next(ApiError.BadRequest<UsernameInputErrors>("Failed editing username.", fieldError));
        }

        req.body = { username: parsedUsername.data };
        return next();
    } catch (error) {
        return next(error);
    }
}