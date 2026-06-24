import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const RefreshToken = sequelize.define("RefreshToken", {
  token: {
    type: DataTypes.TEXT,
    allowNull: false,
  },

  expiresAt: {
    type: DataTypes.DATE,
    allowNull: false,
  },

  revoked: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});

export default RefreshToken;
