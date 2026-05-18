const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/auth");
const { addAddress, getAddresses, setDefaultAddress } = require("../controllers/addressController");

router.post("/", authenticateToken, addAddress);
router.get("/", authenticateToken, getAddresses);
router.put("/:id/set-default", authenticateToken, setDefaultAddress);

module.exports = router;
