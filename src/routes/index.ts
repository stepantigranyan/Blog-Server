import { Router} from 'express';

import userRouter from "@routes/user.router.js";
import postRouter from "@routes/post.route.js";

const mainRouter = Router();

mainRouter.use('/user', userRouter);
mainRouter.use('/post', postRouter);

export default mainRouter;