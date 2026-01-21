// path: src/models/Booking.js
const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema(
  {
    /* ================= CORE REFERENCES ================= */

    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property',
      required: true
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true // customer who requested visit
    },

    /* ================= VISIT REQUEST ================= */

    preferredDate: {
      type: Date,
      required: true
    },

    preferredTime: {
      type: String // e.g. "Morning", "11:00 AM"
    },

    /* ================= BOOKING STATE ================= */

    status: {
      type: String,
      enum: ['pending', 'confirmed', 'rescheduled', 'rejected', 'cancelled'],
      default: 'pending'
    },

    /* ================= ADMIN RESPONSE ================= */

    adminProposedDate: {
      type: Date
    },

    adminProposedTime: {
      type: String
    },

    adminNote: {
      type: String
    },

    respondedAt: {
      type: Date
    },

    /* ================= COMMUNICATION ================= */

    messages: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Message'
      }
    ],

    /* ================= OPTIONAL BUSINESS DATA ================= */

    priceOffered: {
      type: Number
    }
  },
  {
    timestamps: true
  }
);

/* ================= INDEXES ================= */

// Prevent duplicate active bookings for same user & property
BookingSchema.index({ property: 1, user: 1 });

module.exports = mongoose.model('Booking', BookingSchema);
