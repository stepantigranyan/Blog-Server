import { Request, Response, NextFunction } from 'express';

import followService from '@services/follow.service.js';
import ApiSuccess from "@shared/success/ApiSuccess.js";

class FollowController {
    async getFollowings(req: Request, res: Response, next: NextFunction) {
        try {

            const userId = req.params.id as string;
            const followings = await followService.getFollowings(userId);

            return res.status(200).json(ApiSuccess.OK("Followings", followings));
        } catch(error) {
            next(error);
        }
    }

    async subscribe(req: Request, res: Response, next: NextFunction){
        try {
            const followerId = req.body.followerId as string;
            const followingId = req.body.followingId as string;

            await followService.subscribe(followerId, followingId);

            return res.status(200).json(ApiSuccess.OK<boolean>('Successfully followed user.', true))
        } catch (error) {
            next(error);
        }
    }

    async unsubscribe(req: Request, res: Response, next: NextFunction){
        try {
            const followerId = req.body.followerId as string;
            const followingId = req.body.followingId as string;

            console.log(followerId, followingId);

            await followService.unsubscribe(followerId, followingId);

            return res.status(200).json(ApiSuccess.OK<boolean>('Successfully unfollowed user.', true))
        } catch (error) {
            next(error);
        }
    }
}

export default new FollowController();