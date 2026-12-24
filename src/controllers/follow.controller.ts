import { Request, Response, NextFunction } from "express";

import followService from "@services/follow.service.js";
import ApiSuccess from "@shared/success/ApiSuccess.js";

class FollowController {
  async subscribe(req: Request, res: Response, next: NextFunction) {
    try {
      const followerId = req.body.followerId as string;
      const followingId = req.body.followingId as string;

      await followService.subscribe(followerId, followingId);

      return res
        .status(200)
        .json(ApiSuccess.OK<boolean>("Successfully followed user.", true));
    } catch (error) {
      next(error);
    }
  }

  async unsubscribe(req: Request, res: Response, next: NextFunction) {
    try {
      const followerId = req.body.followerId as string;
      const followingId = req.body.followingId as string;

      await followService.unsubscribe(followerId, followingId);

      return res
        .status(200)
        .json(ApiSuccess.OK<boolean>("Successfully unfollowed user.", true));
    } catch (error) {
      next(error);
    }
  }

  async checkFollow(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.params.userId as string;
      const ownerId = req.user.id as string;

      const result = await followService.checkFollow(ownerId, userId);

      return res
          .status(200)
          .json(ApiSuccess.OK<boolean>("Checked", result));
    } catch (error) {
      next(error);
    }
  }

  async getFollowers(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.params.userId as string;
      console.log(userId)
      const result = await followService.getFollowers(userId);

      console.log(result);

      return res
          .status(200)
          .json(ApiSuccess.OK("Followers", result));
    } catch (error) {
      next(error);
    }
  }
  //
  // async getFollowings(req: Request, res: Response, next: NextFunction) {
  //   try {
  //     const userId = req.params.userId as string;
  //     const result = await followService.getFollowings(userId);
  //     return res
  //         .status(200)
  //         .json(ApiSuccess.OK("Followings", result));
  //   } catch (error) {
  //     next(error);
  //   }
  // }
}

export default new FollowController();
