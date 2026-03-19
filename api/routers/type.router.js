import { Router } from "express";
import { typeController } from "../controllers/type.controller.js";

export const typeRouter = Router();

/**
 * @swagger
 * /types:
 *   get:
 *     summary: Récupère tous les type
 *     tags:
 *       - Types
 *     responses:
 *       200:
 *         description: Liste de pokémons
 */
typeRouter.get("/", typeController.getAll);
/**
 * @swagger
 * /pokemons/{id}:
 *   get:
 *     summary: Récupère un type par son ID
 *     tags:
 *       - Types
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
typeRouter.get("/:id", typeController.getById)
