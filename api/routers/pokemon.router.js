import { Router } from "express";
import { pokemonController } from "../controllers/pokemon.controller.js"

export const pokemonRouter = Router();

pokemonRouter.get("/", pokemonController.getAll)
pokemonRouter.get("/:id", pokemonController.getById)
pokemonRouter.get("/search",pokemonController.searchPokemon)