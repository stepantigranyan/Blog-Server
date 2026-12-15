import { NextFunction, Request, Response } from "express";
import { formatFieldErrors } from "@lib/utils.js";
import ApiError from "@shared/errors/ApiError.js";
import {
  PublicInformationEditingShema,
  PublicInformationInputErrors,
} from "@shemas/user/secureInformation.editing.shema.js";

export const publicInformationChangingValidator = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = req.body;

    const parsedData = PublicInformationEditingShema.safeParse(data);

    if (!parsedData.success) {
      const fieldError = formatFieldErrors(
        parsedData.error,
      ) as PublicInformationInputErrors;
      return next(
        ApiError.BadRequest<PublicInformationInputErrors>(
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
