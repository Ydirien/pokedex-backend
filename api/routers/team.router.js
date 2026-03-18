import { Router } from "express";
import { teamController } from "../controllers/team.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

export const teamRouter = Router();

teamRouter.get("/", authenticate,teamController.getAll);
teamRouter.get("/:id", authenticate,teamController.getById);
teamRouter.post("/", authenticate, teamController.create);
teamRouter.patch("/:id",authenticate, teamController.UpdatebyId);
teamRouter.post("/:id/pokemons", authenticate,teamController.addPokemon);
teamRouter.delete("/:id/pokemons/:pokemonId", authenticate,teamController.deletePokemon);
teamRouter.delete("/:id", authenticate,teamController.deleteById);