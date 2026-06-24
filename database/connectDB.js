const { Sequelize } = require("sequelize");
const {
  NODE_ENV,
  DB_NAME,
  DB_USER,
  DB_PASS,
  DB_PORT,
} = require("../config/env");

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: "localhost",
  dialect: "postgres",
  post: DB_PORT,
  logging: NODE_ENV === "production" ? false : console.log("development.local"),
});

module.exports = sequelize;
