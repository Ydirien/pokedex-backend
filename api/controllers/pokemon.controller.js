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

    // async compare (req,res) {
    //     const pokemon = await Pokemon.findAll({
    //         where: { id = {id1 = req.params.id,id2 = req.params.id}}
    //     })
    // }
};