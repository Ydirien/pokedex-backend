import express from 'express';
import 'dotenv/config';
import { typeRouter } from './routers/type.router.js';
import { pokemonRouter } from './routers/pokemon.router.js';
import { teamRouter } from './routers/team.router.js';
import { authRouter } from './routers/auth.router.js';

const app = express()

app.use(express.json());

app.use("/types", typeRouter);
app.use("/pokemons", pokemonRouter);
app.use("/teams", teamRouter)
app.use("/auth", authRouter);



const port = process.env.PORT ||3000;
app.listen(port, () => {
    console.log(`🚀 lancement de l'application http://localhost:${port}`);
})
