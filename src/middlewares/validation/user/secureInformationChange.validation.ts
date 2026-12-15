import { NextFunction, Request, Response } from "express";
import { formatFieldErrors } from "@lib/utils.js";
import ApiError from "@shared/errors/ApiError.js";
import {
  SecureInformationEditingShema,
  SecureInformationInputErrors,
} from "@shemas/user/publicInformation.editing.shema.js";

export const secureInformationChangingValidator = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = req.body;

    const parsedData = SecureInformationEditingShema.safeParse(data);

    if (!parsedData.success) {
      const fieldError = formatFieldErrors(
        parsedData.error,
      ) as SecureInformationInputErrors;
      return next(
        ApiError.BadRequest<SecureInformationInputErrors>(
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
