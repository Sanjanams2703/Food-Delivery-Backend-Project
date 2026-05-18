const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/auth");
const { createOrder, getOrderHistory, getOrderById, cancelOrder } = require("../controllers/orderController");

router.post("/create", authenticateToken, createOrder);
router.get("/", authenticateToken, getOrderHistory);
router.get("/:orderId", authenticateToken, getOrderById);
router.post("/:orderId/cancel", authenticateToken, cancelOrder);

module.exports = router;
