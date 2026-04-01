const express = require("express");
const router = express.Router();

const { createBooking } = require("../controllers/bookingController");
const { verifyToken } = require("../middleware/authMiddleware");


const { confirmBooking } = require("../controllers/bookingController");

// user must be logged in
router.post("/", verifyToken, createBooking);

router.post("/confirm", verifyToken, confirmBooking);

module.exports = router;


