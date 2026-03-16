import { Team } from "../models/index.js";

export const teamController = {

    // consulter la page des équipes
    async getAll(req,res) {
        const team = await Team.findAll()
        res.status(200).json(team)
    },
    // consulter la page/modale d'une équipe
    async getById(req,res) {
        const team = await Team.findByPk(req.params.id)
        if (!team){
            return res.status(404).json({error: "Team not found"});
        }
        res.status(200).json(team);
    },
    // créer une équipe
    async create (req,res) {
        const team = await Team.create(req.body);
        res.status(201).json(team)
    },
    // modifier le nom d'une équipe
    async UpdatebyId (req,res) {
        const [updatedCount, updatedTeam]= await Team.update(req.body , {
            where: {id : req.params.id},
            returning: true,
        });
        if (updatedCount === 0) {
            return res.status(404).json({error: "Team not found"})
        }
        res.status(200).json(updatedTeam[0]);
    },
    // ajouter un Pokémon à une équipe
    async addPokemon (req,res) {
        const teamId = req.params.id
        const { pokemonId } = req.body;

        const team = await Team.findByPk(teamId);
        if (!team) {
            return res.status(404).json({error:"Team not found"});
        }
        await team.addPokemon(pokemonId)
        res.status(200).json({message : "Pokemon added to team"})
    },
    // retirer un Pokémon d'une équipe
    async deletePokemon (req,res) {
        const teamId = req.params.id
        const pokemonId = req.params.pokemonId;

        const team = await Team.findByPk(teamId);
        if (!team) {
            return res.status(404).json({error:"Team not found"});
        }
        await team.removePokemon(pokemonId)
        res.status(200).json({ message : "Pokemon removed from team" }
)
    },
    // supprimer une équipe
    async deleteById (req,res) {
        const deleteCount = await Team.destroy({
            where: {
                id: req.params.id
            }
        });
        if (deleteCount === 0) {
            return res.status(404).json({error: "Team not found"});
        } 
        res.status(204).end();
    }
};