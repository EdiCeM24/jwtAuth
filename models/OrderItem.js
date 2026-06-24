const OrderItem = sequelize.define("OrderItem", {
  quantity: DataTypes.INTEGER,

  price: DataTypes.DECIMAL,
});
