import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const ProductImage = sequelize.define("ProductImage", {
  url: DataTypes.TEXT,
  publicId: DataTypes.STRING,
});

export default ProductImage;
