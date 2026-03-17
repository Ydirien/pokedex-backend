import { sequelize } from "../models/index.js";

try {
    console.log("🗑️ Suppression de toutes les tables...");
    await sequelize.getQueryInterface().dropAllTables();

    console.log("🛠️ Création des tables selon les modèles...");
    await sequelize.sync({ force: true });

    const tables = await sequelize.getQueryInterface().showAllTables();
    console.log("🗃️ Tables créées :", tables);

} catch (error) {
    console.error("❌ Erreur lors de la création des tables :", error);
}

await sequelize.close();