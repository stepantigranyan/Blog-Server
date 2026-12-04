import {NextFunction, Request, Response} from "express";
import {formatFieldErrors} from "@lib/utils.js";
import ApiError from "@shared/errors/ApiError.js";
import {PostCreationShema, PostValidationAttributes, PostValidationErrors} from "@shemas/post/post.creation.shema.js";

export const postCreationValidator = (req: Request, res: Response, next: NextFunction ) => {
    try {
        const rawData: PostValidationAttributes = req.body;

        const parsedData = PostCreationShema.safeParse(rawData);

        if (!parsedData.success) {
            const fieldErrors = formatFieldErrors(parsedData.error) as PostValidationErrors;

            return next(
                ApiError.BadRequest<PostValidationErrors>(
                    "Post creation failed. Please fix the highlighted fields.",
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