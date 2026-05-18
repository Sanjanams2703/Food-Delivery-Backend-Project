const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/auth");
const { addReview, getRestaurantReviews } = require("../controllers/reviewController");

router.post("/restaurant", authenticateToken, addReview);
router.get("/restaurant/:restaurantId", getRestaurantReviews);

module.exports = router;
