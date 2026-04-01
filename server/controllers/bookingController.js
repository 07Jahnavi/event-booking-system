const Booking = require("../models/Booking");
const Event = require("../models/Event");
const User = require("../models/User");
const Stripe = require("stripe");
const { sendBookingEmail } = require("./emailController");

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// 🔹 STEP 1: CREATE PAYMENT INTENT
exports.createBooking = async (req, res) => {
  try {
    const { eventId, tickets } = req.body;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.availableSeats < tickets) {
      return res.status(400).json({
        message: "Not enough seats available"
      });
    }

    const amount = tickets * event.price;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100,
      currency: "inr"
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      eventId,
      tickets
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔹 STEP 2: CONFIRM BOOKING
exports.confirmBooking = async (req, res) => {
  try {
    const { eventId, tickets } = req.body;

    const event = await Event.findById(eventId);

    if (event.availableSeats < tickets) {
      return res.status(400).json({
        message: "Seats not available"
      });
    }

    const totalPrice = tickets * event.price;

    const booking = await Booking.create({
      userId: req.user.id,
      eventId,
      tickets,
      totalPrice,
      paymentStatus: "completed",
      eventDate: event.date
    });

    // 🔻 reduce seats
    event.availableSeats -= tickets;
    await event.save();

    // 🔻 send booking confirmation email
    const user = await User.findById(req.user.id);

    await sendBookingEmail(
      user.email,
      "Booking Confirmed 🎉",
      `Your booking for "${event.title}" is confirmed!`
    );

    res.status(201).json(booking);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};