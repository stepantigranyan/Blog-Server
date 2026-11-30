import { Router} from 'express';
import postRouter from "@routes/post.route.js";

const mainRouter = Router();

mainRouter.use('/post', postRouter);

export default mainRouter;