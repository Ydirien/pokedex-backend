import { Pokemon } from "../models/index.js";

export const pokemonController = {

    // consulter la page des Pokémons
    async getAll(req,res) {
        const pokemon = await Pokemon.findAll()
        res.status(200).json(pokemon)
    },
    // consulter la page/modale d'un Pokémon
    async getById(req,res){
        const pokemon = await Pokemon.findByPk(req.params.id)
        if (!pokemon){
            return res.status(404).json({error: "Pokemon not found"});
        }
        res.status(200).json(Pokemon);
    }
};