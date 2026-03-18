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
    async create(req, res) {
        const { name, description } = req.body;
        const team = await Team.create({
            name,
            description,
            user_id: req.user.user_id
        });
        res.status(201).json(team);
    },

    // modifier le nom d'une équipe
    async UpdatebyId(req, res) {
        const team = await Team.findByPk(req.params.id);
        if (!team) {
            return res.status(404).json({ error: "Team not found" });
        }
        if (team.user_id !== req.user.user_id) {
            return res.status(403).json({ error: "Forbidden" });
        }
        await team.update(req.body);
        res.status(200).json(team);
    },
    // ajouter un Pokémon à une équipe
    async addPokemon (req,res) {
        const team = await Team.findByPk(req.params.id);
        if (!team) {
            return res.status(404).json({error:"Team not found"});
        }
        if (team.user_id !== req.user.user_id) {
            return res.status(403).json({ error: "Forbidden" });
        }
        const { pokemonId } = req.body;
        await team.addPokemon(pokemonId)
        res.status(200).json({message : "Pokemon added to team"})
    },
    // retirer un Pokémon d'une équipe
    async deletePokemon (req,res) {
        const team = await Team.findByPk(req.params.id);
        if (!team) {
            return res.status(404).json({error:"Team not found"});
        }
        if (team.user_id !== req.user.user_id) {
        return res.status(403).json({ error: "Forbidden" });
    }
        const pokemonId = req.params.pokemonId;
        await team.removePokemon(pokemonId)
        res.status(200).json({ message: "Pokemon removed from team" });
    },
    // supprimer une équipe
    async deleteById (req, res) {
        const team = await Team.findByPk(req.params.id);

        if (!team) {
            return res.status(404).json({ error: "Team not found" });
        }

        if (team.user_id !== req.user.user_id) {
            return res.status(403).json({ error: "Forbidden" });
        }

        await team.destroy();

        res.status(204).end();
    }
};