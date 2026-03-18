import { where } from "sequelize";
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
        res.status(200).json(pokemon);
    },
    // rechercher un Pokémon par son nom
    // Trouve actuellement que le nom exact
    async searchPokemon (req,res) {
        if(!req.query.name){
            return res.status(400).json({error: "Params not found"});
        }
        const pokemon = await Pokemon.findAll({
            where : {name : req.query.name}
        })
        if (pokemon.length === 0){
            return res.status(404).json({error: "Pokemon not found"});
        }
        res.status(200).json(pokemon)
    },

    // Comparer deux Pokémons
    async comparePokemon (req,res) {
        const {id1 , id2} = req.params;

        const pokemon1 = await Pokemon.findByPk(id1);
        const pokemon2 = await Pokemon.findByPk(id2);

        if (!pokemon1 || !pokemon2) {
            return res.status(404).json({error : "Pokemon not found"})
        }
        const keysToCompare = [
                "name",
                "type",
                "hp",
                "attack",
                "defense",
                "speed"
            ];

        const differences = {};

        for (const key of keysToCompare) {
            if (pokemon1[key] !== pokemon2[key]) {
                differences[key] = {
                    pokemon1: pokemon1[key],
                    pokemon2: pokemon2[key]
                };
            }
        }

        return res.json({
            identical: Object.keys(differences).length === 0,
            differences
        });
    }
};