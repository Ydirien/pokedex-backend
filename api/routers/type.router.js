import { Router } from "express";
import { typeController } from "../controllers/type.controller.js";

export const typeRouter = Router();

/**
 * @swagger
 * /types:
 *   get:
 *     summary: Récupère tous les types
 *     tags:
 *       - Types
 *     responses:
 *       200:
 *         description: Liste des types
 */
typeRouter.get("/", typeController.getAll);
/**
 * @swagger
 * /types/{id}:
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
