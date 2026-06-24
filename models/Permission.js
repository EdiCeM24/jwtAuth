import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Permission = sequelize.define("Permission", {
  name: {
    type: DataTypes.STRING,
    unique: true,
  },
});

export default Permission;
