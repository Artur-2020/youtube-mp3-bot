import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../db';
import {PlanAttributes} from "../interfaces";
import User from "./user";



export default class Plan extends Model<PlanAttributes> implements PlanAttributes {
    public id!: number;
    public name!: string;
    public monthlyLimit!: number;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Plan.init(
    {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        monthlyLimit: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: 'plans',
        modelName: 'Plan',
        timestamps: true,
    }
);
