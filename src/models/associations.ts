import State from './state';
import User from './user';
import Log from './log';
import Plan from './plan';

export function setupAssociations(): void {
    // Plan <-> User
    Plan.hasMany(User, { foreignKey: 'planId', as: 'users' });
    User.belongsTo(Plan, { foreignKey: 'planId', as: 'plan' });

    // User <-> State
    User.hasOne(State, { foreignKey: 'chatId', onDelete: 'CASCADE', as: 'state' });
    State.belongsTo(User, { foreignKey: 'chatId', as: 'user' });

    // User <-> Log
    User.hasMany(Log, { foreignKey: 'chatId', onDelete: 'CASCADE' });
    Log.belongsTo(User, { foreignKey: 'chatId' });
}