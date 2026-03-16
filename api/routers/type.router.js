import { Router } from "express";
import { typeController } from "../controllers/type.controller.js";

export const typeRouter = Router();

typeRouter.get("/", typeController.test);
