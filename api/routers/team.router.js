import { Router } from "express";
import { teamController } from "../controllers/team.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

export const teamRouter = Router();

/**
 * @swagger
 * /teams:
 *   get:
 *     summary: Récupère toute les team
 *     tags:
 *       - Teams
 *     responses:
 *       200:
 *         description: Liste de pokémons
 */
teamRouter.get("/", authenticate,teamController.getAll);
/**
 * @swagger
 * /teams/{id}:
 *   get:
 *     summary: Récupère une team par son ID
 *     tags:
 *       - Teams
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du type
 *     responses:
 *       200:
 *         description: Détail du type
 *       404:
 *         description: Type non trouvé
 */
teamRouter.get("/:id", authenticate,teamController.getById);
teamRouter.post("/", authenticate, teamController.create);
teamRouter.patch("/:id",authenticate, teamController.UpdatebyId);
teamRouter.post("/:id/pokemons", authenticate,teamController.addPokemon);
teamRouter.delete("/:id/pokemons/:pokemonId", authenticate,teamController.deletePokemon);
teamRouter.delete("/:id", authenticate,teamController.deleteById);