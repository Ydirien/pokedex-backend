import { Model, DataTypes } from "sequelize";
import { sequelize } from "./sequelize.client.js";

export class Type extends Model {}

Type.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: { type: DataTypes.STRING, allowNull: false },
        color: { type: DataTypes.STRING(7), allowNull: false }
    },
    {
        sequelize,
        tableName: "type",
        modelName: "Type",
        timestamps: false
    }
);