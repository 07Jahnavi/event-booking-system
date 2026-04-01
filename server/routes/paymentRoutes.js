const express = require("express");
const router = express.Router();

const { createPaymentIntent } = require("../controllers/paymentController");
const { verifyToken } = require("../middleware/authMiddleware");

router.post("/", verifyToken, createPaymentIntent);

module.exports = router;