const Wishlist = sequelize.define("Wishlist", {});

User.belongsToMany(Product, {
  through: Wishlist,
});
