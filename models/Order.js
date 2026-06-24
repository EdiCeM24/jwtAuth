const Order = sequelize.define("Order", {
  orderNumber: {
    type: DataTypes.STRING,
    unique: true,
  },

  totalAmount: DataTypes.DECIMAL,

  status: {
    type: DataTypes.ENUM(
      "PENDING",
      "PROCESSING",
      "SHIPPED",
      "DELIVERED",
      "CANCELLED",
      "REFUNDED",
    ),
  },
});
