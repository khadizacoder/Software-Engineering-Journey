import { Router, type Request, type Response } from "express";
import { profileController } from "./profile.controller";

const router = Router();

router.post("/", profileController.createProfile);

router.get("/", async(req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "This is profile route",
        authore : "KhadizaCoder"
    })
})

export const profileRoute = router;