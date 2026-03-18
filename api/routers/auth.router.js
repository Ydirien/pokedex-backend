import { Router } from "express";
import { authController } from "../controllers/auth.controller.js";
import { validateUserRegistration , validateUserLogin } from "../middlewares/auth.middleware.js";

export const authRouter = Router();

authRouter.post("/register",validateUserRegistration, authController.registerUser)
authRouter.post("/login",validateUserLogin, authController.loginUser)
