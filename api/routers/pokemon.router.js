import { Router } from "express";
import { pokemonController } from "../controllers/pokemon.controller"

export const pokemonRouter = Router();

pokemonRouter.get("/", pokemonController.getAll)
pokemonRouter.get("/:id", pokemonController.getById)