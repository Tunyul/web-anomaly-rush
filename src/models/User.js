const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const { verifyPassword } = require('../utils/passwords');

const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password_hash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    game_uid: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    game_uid_verified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    game_uid_verified_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    game_uid_link_method: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'challenge',
    },
    role: {
      type: DataTypes.STRING,
      defaultValue: 'user', // 'user', 'admin'
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: 'users',
    timestamps: true, // created_at, updated_at
  },
);

// Instance method to check password
User.prototype.checkPassword = async function (password) {
  const result = await verifyPassword(password, this.password_hash);
  return result.valid;
};

module.exports = User;
