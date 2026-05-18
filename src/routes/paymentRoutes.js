const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/auth");
const { processPayment, getPaymentStatus } = require("../controllers/paymentController");

router.post("/process", authenticateToken, processPayment);
router.get("/:orderId", authenticateToken, getPaymentStatus);

module.exports = router;
