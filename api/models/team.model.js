import { Model, DataTypes } from "sequelize";
import { sequelize } from "./sequelize.client.js";

export class Team extends Model {}

Team.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: { type: DataTypes.STRING, allowNull: false },
        description: { type: DataTypes.TEXT }
    },
    {
        sequelize,
        tableName: "team",
        modelName: "Team",
        timestamps: false
    }
);