import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const AuditLog = sequelize.define("AuditLog", {
  action: DataTypes.STRING,
  entity: DataTypes.STRING,
  entityId: DataTypes.INTEGER,
  ipAddress: DataTypes.STRING,
});

export default AuditLog;
