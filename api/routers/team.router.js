import { Router } from "express";
import { teamController } from "../controllers/team.controller.js";

export const teamRouter = Router();

teamRouter.get("/", teamController.getAll);
teamRouter.get("/:id", teamController.getById);
teamRouter.post("/", teamController.create);
teamRouter.patch("/:id", teamController.UpdatebyId);
teamRouter.post("/:id/pokemons", teamController.addPokemon);
teamRouter.delete("/:id/pokemons/:pokemonId", teamController.deletePokemon);
teamRouter.delete("/:id", teamController.deleteById);