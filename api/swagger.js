import swaggerJsdoc from "swagger-jsdoc";

const swaggerDefinition = {
    openapi: "3.0.0",
    info: {
        title: "Pokedex API",
        version: "1.0.0",
        description: "Documentation de l'API Pokédex",
    },
    servers: [
    {
      url: "http://localhost:3000", // adapte au port de ton app
    },
    ],
};

export const swaggerOptions = {
    swaggerDefinition,
    apis: ["./routers/*.js"], // chemins vers tes fichiers de routes
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);
