// scripts/seed.js
import { Pokemon, Type, Team, User, sequelize } from "../models/index.js";

try {
    console.log("🌱 Seeding de la base...");

    // --- Types ---
    const feu = await Type.create({ name: "Feu", color: "#F08030" });
    const eau = await Type.create({ name: "Eau", color: "#6890F0" });
    const plante = await Type.create({ name: "Plante", color: "#78C850" });

    // --- Pokémons ---
    const bulbizarre = await Pokemon.create({
        name: "Bulbizarre",
        hp: 45, atk: 49, def: 49, atk_spe: 65, def_spe: 65, speed: 45,
        sprite: "bulbizarre.png"
    });

    const salameche = await Pokemon.create({
        name: "Salamèche",
        hp: 39, atk: 52, def: 43, atk_spe: 60, def_spe: 50, speed: 65,
        sprite: "salameche.png"
    });

    const carapuce = await Pokemon.create({
        name: "Carapuce",
        hp: 44, atk: 48, def: 65, atk_spe: 50, def_spe: 64, speed: 43,
        sprite: "carapuce.png"
    });

    // --- Relations Pokémon ↔ Type ---
    await bulbizarre.addTypes([plante]);
    await salameche.addTypes([feu]);
    await carapuce.addTypes([eau]);

    // --- User ---
    const user = await User.create({
        username: "gaetan",
        email: "gaetan@example.com",
        password: "test"
    });

    // --- Team ---
    const team = await Team.create({
        name: "Team Gaetan",
        user_id: user.id
    });

    // --- Relations Team ↔ Pokémon ---
    await team.addPokemons([bulbizarre.id, salameche.id]);

    console.log("✅ Seeding terminé !");
} catch (error) {
    console.error("❌ Erreur lors du seeding :", error);
}

await sequelize.close();