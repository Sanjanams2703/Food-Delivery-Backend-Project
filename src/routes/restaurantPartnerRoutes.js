const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/auth");
const { registerRestaurant, loginRestaurant, getProfile, updateStatus } = require("../controllers/restaurantPartnerController");
const { addMenuItem, getMenuItems, updateMenuItem, deleteMenuItem } = require("../controllers/menuItemController");
const { addMenuCategory, getMenuCategories, updateMenuCategory, deleteMenuCategory } = require("../controllers/menuCategoryController");
const { getOrders, getOrderDetails, updateOrderStatus } = require("../controllers/restaurantOrderController");

// Auth
router.post("/register", registerRestaurant);
router.post("/login", loginRestaurant);
router.get("/profile", authenticateToken, getProfile);
router.put("/status", authenticateToken, updateStatus);

// Menu Categories
router.post("/menu/categories", authenticateToken, addMenuCategory);
router.get("/menu/categories", authenticateToken, getMenuCategories);
router.put("/menu/categories/:categoryId", authenticateToken, updateMenuCategory);
router.delete("/menu/categories/:categoryId", authenticateToken, deleteMenuCategory);

// Menu Items
router.post("/menu/items", authenticateToken, addMenuItem);
router.get("/menu/items", authenticateToken, getMenuItems);
router.put("/menu/items/:itemId", authenticateToken, updateMenuItem);
router.delete("/menu/items/:itemId", authenticateToken, deleteMenuItem);

// Orders
router.get("/orders", authenticateToken, getOrders);
router.get("/orders/:orderId", authenticateToken, getOrderDetails);
router.put("/orders/:orderId/status", authenticateToken, updateOrderStatus);

module.exports = router;
