// utils/sendMail.js
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

module.exports = async function sendMail({ to, subject, html, replyTo }) {
  return transporter.sendMail({
    from: `"Farmland Listings" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
    replyTo,
  });
};
