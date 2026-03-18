import { Type } from "../models/index.js";

export const typeController = {

    // consulter la page récapitulative des types
    async getAll(req,res) {
        const type = await Type.findAll()
        res.status(200).json(type)
    },
    // consulter la page récapitulative d'un type
    async getById(req, res) {
        const type = await Type.findByPk(req.params.id, {
            include: {
                association: "pokemons"
            }
        });
        if (!type) {
            return res.status(404).json({ error: "Type not found" });
        }
        res.status(200).json(type);
    }
};