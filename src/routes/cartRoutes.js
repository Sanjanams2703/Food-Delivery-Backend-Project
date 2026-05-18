const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/auth");
const { addToCart, getCart, updateCartItem, removeCartItem, clearCart } = require("../controllers/cartController");

router.post("/add", authenticateToken, addToCart);
router.get("/", authenticateToken, getCart);
router.put("/update/:itemId", authenticateToken, updateCartItem);
router.delete("/remove/:itemId", authenticateToken, removeCartItem);
router.delete("/clear", authenticateToken, clearCart);

module.exports = router;
