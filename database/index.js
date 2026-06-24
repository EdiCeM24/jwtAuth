await queryInterface.addIndex("Products", ["slug"]);

await queryInterface.addIndex("Products", ["categoryId"]);

await queryInterface.addIndex("Products", ["sku"]);

await queryInterface.addIndex("Orders", ["userId"]);

await queryInterface.addIndex("Orders", ["status"]);

await queryInterface.addIndex("OrderItems", ["productId"]);

await queryInterface.addIndex("Users", ["email"]);

await queryInterface.addIndex("Inventory", ["warehouseId"]);

// Additional Production Composite Indexes
await queryInterface.addIndex("Products", ["categoryId", "status"]);

await queryInterface.addIndex("Orders", ["status", "createdAt"]);

await queryInterface.addIndex("ProductVariants", ["productId", "sku"]);
