import { User } from "./user.model.js";
import { Pokemon } from "./pokemon.model.js";
import { Team } from "./team.model.js";
import { Type } from "./type.model.js";
import { sequelize } from "./sequelize.client.js";

Pokemon.belongsToMany(Type, {
    through: "pokemon_type",
    foreignKey: "pokemon_id",
    otherKey: "type_id",
    as: "types"
});

Type.belongsToMany(Pokemon, {
    through: "pokemon_type",
    foreignKey: "type_id",
    otherKey: "pokemon_id",
    as: "pokemons"
});

Pokemon.belongsToMany(Team, {
    through: "team_pokemon",
    foreignKey: "pokemon_id",
    otherKey: "team_id",
    as: "teams"
});

Team.belongsToMany(Pokemon, {
    through: "team_pokemon",
    foreignKey: "team_id",
    otherKey: "pokemon_id",
    as: "pokemons"
});

User.hasMany(Team, {
    foreignKey: "user_id",
    as: "teams"
});

Team.belongsTo(User, {
    foreignKey: "user_id",
    as: "user"
});


export { User, Team, Pokemon, Type, sequelize };