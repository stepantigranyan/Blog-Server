import 'dotenv/config';

import express, { type Express } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import mainRouter from "@routes/index.js";

import { errorMiddleware } from '@shared/middlewares/error.middleware.js';

const app: Express = express();

app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        credentials: true,
        origin: process.env.CLIENT_URL,
    })
);

app.use(`/${process.env.API_KEY!}`, mainRouter);
app.use(errorMiddleware);

export default app;
