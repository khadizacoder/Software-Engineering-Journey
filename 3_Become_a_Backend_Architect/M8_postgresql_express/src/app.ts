import type { Application, Request, Response } from "express";
import express from 'express'
import { userRouter } from "./modules/user/user.route";
import { profileRouter } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";
import fs from "fs";
import logger from "./middleware/logger.middleware";

const app: Application = express();
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.use(logger)

app.use("/api/v1/users", userRouter);
app.use("/api/v1/profiles", profileRouter);
app.use("/api/v1/auth", authRoute);

app.get("/", async (req: Request, res: Response) => {
    try {
        res.status(200).json({
            success: true,
            message: "This is root route with express server",
            author: "KH Coder"
        });
    } catch (error: any) {
        res.status(404).json({
            success: false,
            message: "Server Not found"
        });
    }
})

export default app;