import 'dotenv/config';
import { sequelize } from './models/sequelize.client.js';
import './models/index.js'; // Important: importe les modèles pour qu'ils soient connus de Sequelize

async function syncDb() {
    try {
        // L'option { alter: true } compare l'état actuel de la DB avec les modèles et applique les changements.
        // C'est utile en développement, mais dangereux en production.
        await sequelize.sync({ alter: true });
        console.log("✅ Database synchronized successfully!");
    } catch (error) {
        console.error("❌ Error synchronizing the database:", error);
    } finally {
        await sequelize.close();
    }
}

syncDb();
