import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Warehouse = sequelize.define("Warehouse", {
  name: DataTypes.STRING,

  address: DataTypes.TEXT,

  manager: DataTypes.STRING,
});

export default Warehouse;
