import { Router } from "express";
import { profileController } from "./profile.controller";


const router = Router();

router.post("/", profileController.createProfile);
router.get("/", profileController.getAllUsers);
router.get("/:id", profileController.getSingleUser);
router.put("/:id", profileController.updateUserProfle);
router.delete("/:id", profileController.deleteUserProfile);

export const profileRouter = router;