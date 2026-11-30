import { Request, Response, NextFunction } from 'express';
import ApiError from '@shared/errors/ApiError.js';

export const errorMiddleware = (
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (error instanceof ApiError) {
        return res.status(error.status).json({ ...error });
    }

    console.log(error);

    return res
        .status(500)
        .json({
            status: 500,
            success: false,
            message: 'Internal Server Error',
        });
};
