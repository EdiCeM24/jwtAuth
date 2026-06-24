import User from "./User.model.js";
import Product from "./Product.model.js";
import Category from "./Category.model.js";
import ProductVariant from "./ProductVariant.model.js";
import Color from "./Color.model.js";
import Size from "./Size.model.js";
import Order from "./Order.model.js";
import OrderItem from "./OrderItem.model.js";
import Cart from "./Cart.model.js";
import CartItem from "./CartItem.model.js";
import Wishlist from "./Wishlist.model.js";
import Warehouse from "./Warehouse.model.js";
import Inventory from "./Inventory.model.js";

Product.belongsTo(Category);

Category.hasMany(Product);

Product.hasMany(ProductVariant);

ProductVariant.belongsTo(Product);

Order.belongsTo(User);

User.hasMany(Order);

Warehouse.hasMany(Inventory);

Inventory.belongsTo(Warehouse);

Product.hasMany(Inventory);

Inventory.belongsTo(Product);

export {
 User,
 Product,
 Category,
 ProductVariant,
 Order,
 OrderItem,
 Cart,
 CartItem,
 Wishlist
};









Category.hasMany(Category, {
  as: "children",
  foreignKey: "parentId",
});

Category.belongsTo(Category, {
  as: "parent",
  foreignKey: "parentId",
});

Product.hasMany(ProductVariant);
ProductVariant.belongsTo(Product);

Color.hasMany(ProductVariant);
ProductVariant.belongsTo(Color);

Size.hasMany(ProductVariant);
ProductVariant.belongsTo(Size);

Order.hasMany(OrderItem);

OrderItem.belongsTo(Order);

Product.belongsToMany(
 Order,
 {
  through:OrderItem
 }
);

// Example
// Electronics
//  ├── Phones
//  ├── Laptops
//  └── Tablets
