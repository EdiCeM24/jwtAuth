const ProductVariant = sequelize.define("ProductVariant", {
  sku: {
    type: DataTypes.STRING,
    unique: true,
  },

  price: DataTypes.DECIMAL,

  stock: DataTypes.INTEGER,
});
