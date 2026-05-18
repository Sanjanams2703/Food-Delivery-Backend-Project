const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/auth");
const { addFavorite, removeFavorite, getFavorites } = require("../controllers/favoriteController");

router.post("/", authenticateToken, addFavorite);
router.get("/", authenticateToken, getFavorites);
router.delete("/:restaurantId", authenticateToken, removeFavorite);

module.exports = router;
