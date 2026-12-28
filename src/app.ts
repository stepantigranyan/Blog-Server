import "dotenv/config";

import express, { type Express } from "express";
import cookieParser from "cookie-parser";
import { createServer } from "http";
import { initSocket } from "@/socket/index.js";
import cors from "cors";

import mainRouter from "@routes/index.js";

import { errorMiddleware } from "@shared/middlewares/error.middleware.js";

const app: Express = express();
const httpServer = createServer(app);

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    credentials: true,
    origin: process.env.CLIENT_URL,
  }),
);

app.use(`/api`, mainRouter);
app.use(errorMiddleware);

initSocket(httpServer);

export default httpServer;
