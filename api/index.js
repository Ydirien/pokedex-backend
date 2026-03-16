import express from 'express';
import 'dotenv/config';
import { sequelize } from "./models/index.js";

const app = express()

app.use(express.json());




const port = process.env.PORT ||3000;
app.listen(port, () => {
    console.log(`🚀 lancement de l'application http://localhost:${port}`);
})
