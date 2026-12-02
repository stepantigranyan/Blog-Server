import { Request, Response, NextFunction } from "express";
import { formatFieldErrors } from "@lib/utils.js";
import {
    AuthSignUpShema,
    SignUpAttributes,
    SignUpInputErrors,
} from "@/shemas/auth.shema.js";

import ApiError from "@shared/errors/ApiError.js";

export const signUpValidator = (req: Request, res: Response, next: NextFunction ) => {
    try {
        const rawData: SignUpAttributes = req.body;

        const parsedData = AuthSignUpShema.safeParse(rawData);

        if (!parsedData.success) {
            const fieldErrors = formatFieldErrors(parsedData.error) as SignUpInputErrors;

            return next(
                ApiError.BadRequest<SignUpInputErrors>(
                    "Registration failed. Please fix the highlighted fields.",
                    fieldErrors
                )
            );
        }

        req.body = parsedData.data;
        return next()
    } catch (error) {
        return next(error);
    }
}