import { NextFunction, Request, Response } from "express";
import { formatFieldErrors } from "@lib/utils.js";
import ApiError from "@shared/errors/ApiError.js";
import {
  UsernameEditingShema,
  UsernameInputErrors,
} from "@shemas/user/username.editing.shema.js";

export const usernameValidator = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = req.body;

    const parsedData = UsernameEditingShema.safeParse(data);

    if (!parsedData.success) {
      const fieldError = formatFieldErrors(
        parsedData.error,
      ) as UsernameInputErrors;
      return next(
        ApiError.BadRequest<UsernameInputErrors>(
          "Failed editing username.",
          fieldError,
        ),
      );
    }

    req.body = parsedData.data;
    return next();
  } catch (error) {
    return next(error);
  }
};
