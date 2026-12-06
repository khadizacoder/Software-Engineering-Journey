import express from 'express';
import { authController } from './auth.controller';

const router = express();

// api/v1/auth/login
router.post("/login", authController.loginUser);

export const authRoute = router; 