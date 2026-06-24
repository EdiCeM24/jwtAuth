const dotenv = require("dotenv");

dotenv.config({ path: `.env.${process.env.NODE_ENV || "development"}.local` });

const {
  NODE_ENV,
  PORT,
  JWT_SECRET_KEY,
  SESSION_SECRET_KEY,
  JWT_REFRESH_KEY,
  DB_NAME,
  DB_USER,
  DB_PASS,
  DB_PORT,
  DATABASE_URL,
} = process.env;

module.exports = {
  NODE_ENV,
  PORT,
  DB_NAME,
  DB_USER,
  DB_PASS,
  DB_PORT,
  JWT_SECRET_KEY,
  SESSION_SECRET_KEY,
  JWT_REFRESH_KEY,
  DATABASE_URL,
};
