import type { Application, Request, Response } from "express";
import express from "express"
import { userRoute } from "./modules/users/users.route";
import { profileRoute } from "./modules/profile/profile.route";

const app : Application = express();
app.use(express.json())
app.use(express.text())
app.use(express.urlencoded({"extended" : true}));

app.use("/api/v1/users", userRoute);
app.use("/api/v1/profile", profileRoute)

app.get("/", async(req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "This is Root route",
        authore : "KhadizaCoder"
    })
})

export default app;