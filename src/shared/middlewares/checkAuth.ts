import { Request, Response, NextFunction } from "express";

import jwtService from "@shared/jwt/index.js";
import ApiError from "@shared/errors/ApiError.js";

const checkAuth = (req: Request, res: Response, next: NextFunction) => {
  try {
    let accessToken: string | undefined;

    const authorization = req.headers.authorization;
    if (authorization?.startsWith("Bearer ")) {
      accessToken = authorization.split(" ")[1];
    } else if (req.cookies?.accessToken) {
      accessToken = req.cookies.accessToken;
    }

    if (!accessToken) {
      return next(ApiError.Unauthorized("Unauthorized."));
    }

    const user = jwtService.validateToken(accessToken);

    if (!user) {
      return next(ApiError.Unauthorized("Unauthorized."));
    }

    req.user = user;
    next();
  } catch (error) {
    next(ApiError.Unauthorized("Unauthorized."));
  }
};

export default checkAuth;