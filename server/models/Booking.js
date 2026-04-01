const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  tickets: Number,
  totalPrice: Number,
  paymentStatus: String,
  eventDate: Date
});

module.exports = mongoose.model("Booking", bookingSchema);