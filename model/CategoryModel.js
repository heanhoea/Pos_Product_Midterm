const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Category = sequelize.define(
  "category_Hoea",
  {
    Category_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    Category_Name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "category_Hoea",
    timestamps: false,
  }
);

module.exports = Category;
