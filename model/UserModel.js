const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define(
  "User_Hoea",
  {
    User_ID: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    Username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    Userpass: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "user_Hoea",
    timestamps: false,
  }
);

module.exports = User;
