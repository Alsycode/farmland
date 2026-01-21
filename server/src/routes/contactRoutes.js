const express = require("express");
const { body, validationResult } = require("express-validator");
const sendMail = require("../utils/sendMail");
const spamCheck = require("../utils/spamCheck");
const ContactMessage = require("../models/ContactMessage");

const router = express.Router();

router.post(
  "/",
  [
    body("name").notEmpty(),
    body("fromEmail").isEmail(),
    body("content").notEmpty(),
  ],
  async (req, res) => {
    console.log("🟢 STEP 1: /api/contact hit");

    const errors = validationResult(req);
    console.log("🟡 STEP 2: validation result →", errors.array());

    if (!errors.isEmpty()) {
      console.log("🔴 VALIDATION FAILED");
      return res.status(400).json({ error: "Invalid form data" });
    }

    const { name, fromEmail, subject, content } = req.body;
    console.log("🟢 STEP 3: request body →", req.body);

    const ip =
      req.headers["x-forwarded-for"] ||
      req.socket.remoteAddress;

    const userAgent = req.headers["user-agent"];

    console.log("🟢 STEP 4: metadata", { ip, userAgent });

    // 🛑 Spam check
    const spamResult = spamCheck({
      email: fromEmail,
      message: content,
    });

    console.log("🟡 STEP 5: spam check result →", spamResult);

    // 🗂 Save to DB
    console.log("🟢 STEP 6: saving message to MongoDB...");
    let messageDoc;
    try {
      messageDoc = await ContactMessage.create({
        name,
        email: fromEmail,
        subject,
        message: content,
        ip,
        userAgent,
        spam: spamResult.spam,
        spamReason: spamResult.reason,
      });
      console.log("🟢 STEP 7: saved to MongoDB →", messageDoc._id);
    } catch (dbErr) {
      console.error("🔴 DB SAVE FAILED", dbErr);
      return res.status(500).json({ error: "DB save failed" });
    }

    // 🚫 Spam stop
    if (spamResult.spam) {
      console.log("🚫 STEP 8: message flagged as spam, skipping email");
      return res.json({
        success: true,
        message: "Message received",
      });
    }

    try {
      console.log("🟢 STEP 9: sending ADMIN email...");

      await sendMail({
        to: process.env.ADMIN_EMAIL,
        subject: subject || "New Contact Enquiry",
        replyTo: fromEmail,
        html: `
          <h3>New Contact Message</h3>
          <p><b>Name:</b> ${name}</p>
          <p><b>Email:</b> ${fromEmail}</p>
          <p>${content}</p>
        `,
      });

      console.log("🟢 STEP 10: admin email sent");

      console.log("🟢 STEP 11: sending AUTO-REPLY email...");

      await sendMail({
        to: fromEmail,
        subject: "We received your enquiry",
        html: `
          <p>Hi ${name},</p>
          <p>Thanks for contacting <b>Farmland Listings</b>.</p>
          <p>We’ll get back to you shortly.</p>
        `,
      });

      console.log("🟢 STEP 12: auto-reply email sent");

      messageDoc.emailSent = true;
      await messageDoc.save();

      console.log("🟢 STEP 13: message marked as emailSent");

      res.json({ success: true });
    } catch (err) {
      console.error("🔴 STEP 14: EMAIL FAILED", err);
      res.status(500).json({ error: "Email failed to send" });
    }
  }
);

module.exports = router;
