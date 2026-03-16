import { Model, DataTypes } from "sequelize";
import { sequelize } from "./sequelize.client.js";

export class Team extends Model {}

Team.init(
    {
        name: { 
            type: DataTypes.STRING, 
            allowNull: false 
        },
        description: { 
            type: DataTypes.TEXT 
        }
    },
    {
        sequelize,
        tableName: "team",
        modelName: "Team",
    }
);