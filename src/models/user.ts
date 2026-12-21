import {DataTypes, Model, Optional} from 'sequelize';
import {sequelize} from '../db';
import {UserAttributes} from '../interfaces';
import State from "./state";
import Plan from "./plan";
// Define attributes interface


// Define optional attributes for model creation
type UserCreationAttributes = Optional<
    UserAttributes,
    'planId' | 'username' | 'full_name' | 'createdAt' | 'updatedAt'
>;

// Define the State model
export default class User
    extends Model<UserAttributes, UserCreationAttributes>
    implements UserAttributes {

    public chatId!: number;
    public planId!: number | null;
    public userId!: number;
    public username!: string | null;
    public full_name!: string | null;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

// Initialize the model
User.init(
    {
        planId: {
            type: DataTypes.BIGINT,
            allowNull: true,
            references: {
                model: 'plans',
                key: 'id',
            },
        },
        chatId: {
            primaryKey: true,
            type: DataTypes.BIGINT,
            allowNull: false,
            unique: true
        },
        userId: {
            type: DataTypes.BIGINT,
            allowNull: false,
            unique: true
        },
        username: {
            type: DataTypes.STRING,
            allowNull: true,
            unique: true
        },
        full_name: {
            type: DataTypes.STRING,
            allowNull: true
        },
    },
    {
        sequelize,
        tableName: 'users',
        modelName: 'User',
        timestamps: true
    }
);