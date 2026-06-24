import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Inventory = sequelize.define("Inventory", {
  quantity: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },

  reserved: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
});

export default Inventory;
