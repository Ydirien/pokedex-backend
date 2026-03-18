import { Router } from "express";
import { pokemonController } from "../controllers/pokemon.controller.js"

export const pokemonRouter = Router();

/**
 * @swagger
 * /api/pokemons:
 *   get:
 *     summary: Récupère tous les pokémons
 *     tags:
 *       - Pokemons
 *     responses:
 *       200:
 *         description: Liste de pokémons
 */

pokemonRouter.get("/", pokemonController.getAll)
/**
 * @swagger
 * /api/pokemons/search:
 *   get:
 *     summary: Recherche un pokémon
 *     tags:
 *       - Pokemons
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: Nom du pokémon à rechercher
 *     responses:
 *       200:
 *         description: Résultat de la recherche
 */

pokemonRouter.get("/:id", pokemonController.getById)
/**
 * @swagger
 * /api/pokemons/{id}:
 *   get:
 *     summary: Récupère un pokémon par son ID
 *     tags:
 *       - Pokemons
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du pokémon
 *     responses:
 *       200:
 *         description: Détail du pokémon
 *       404:
 *         description: Pokémon non trouvé
 */

pokemonRouter.get("/search",pokemonController.searchPokemon)