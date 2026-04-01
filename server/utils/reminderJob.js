const cron = require("node-cron");
const Booking = require("../models/Booking");
const User = require("../models/User");
const Event = require("../models/Event");
const { sendBookingEmail } = require("../controllers/emailController");

// 🔥 For testing: runs every minute
cron.schedule("0 9 * * *", async () => {
  console.log("Running reminder job...");

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const bookings = await Booking.find();

  for (let booking of bookings) {
    const eventDate = new Date(booking.eventDate);

    // ✅ check if event is tomorrow
    if (
      eventDate.getDate() === tomorrow.getDate() &&
      eventDate.getMonth() === tomorrow.getMonth() &&
      eventDate.getFullYear() === tomorrow.getFullYear()
    ) {
      const user = await User.findById(booking.userId);
      const event = await Event.findById(booking.eventId);

      await sendBookingEmail(
        user.email,
        "Reminder ⏰",
        `Reminder: Your event "${event.title}" is tomorrow!`
      );

      console.log("Reminder sent to:", user.email);
    }
  }
});