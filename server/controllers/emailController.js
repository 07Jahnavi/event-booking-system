const nodemailer = require("nodemailer");

// ✅ transporter using env variables
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// ✅ Generic email sender (reusable)
exports.sendBookingEmail = async (email, subject, message) => {
  try {
    console.log("Sending email to:", email);

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: subject,
      text: message
    });

    console.log("Email sent ✅");
  } catch (error) {
    console.log("Email error:", error.message);
  }
};