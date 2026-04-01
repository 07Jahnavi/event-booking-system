const express = require("express");
const router = express.Router();

const {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent
} = require("../controllers/eventController");

const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// PUBLIC
router.get("/", getEvents);
router.get("/:id", getEventById);

// ADMIN
router.post("/", verifyToken, isAdmin, createEvent);
router.put("/:id", verifyToken, isAdmin, updateEvent);
router.delete("/:id", verifyToken, isAdmin, deleteEvent);

module.exports = router;