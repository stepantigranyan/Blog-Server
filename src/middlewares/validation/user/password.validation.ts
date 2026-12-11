import { NextFunction, Request, Response } from "express";
import { formatFieldErrors } from "@lib/utils.js";
import ApiError from "@shared/errors/ApiError.js";
import {
  PasswordEditingShema,
  PasswordInputErrors,
} from "@shemas/user/password.editing.shema.js";

export const passwordValidator = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = req.body;

    const parsedData = PasswordEditingShema.safeParse(data);

    if (!parsedData.success) {
      const fieldError = formatFieldErrors(
        parsedData.error,
      ) as PasswordInputErrors;
      return next(
        ApiError.BadRequest<PasswordInputErrors>(
          "Failed editing password.",
          fieldError,
        ),
      );
    }

    req.body = {
      password: parsedData.data.currentPassword,
      newPassword: parsedData.data.newPassword,
    };

    return next();
  } catch (error) {
    return next(error);
  }
};
