const mongoose = require('mongoose');

const BuilderSchema = new mongoose.Schema(
  {
    /* ================= CORE ================= */

    companyName: {
      type: String,
      trim: true,
      maxlength: 120,
      required: true,
    },

    contactPerson: {
      type: String,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    alternatePhone: {
      type: String,
      trim: true,
    },

    whatsapp: {
      type: String,
      trim: true,
    },

    website: {
      type: String,
      trim: true,
    },

    /* ================= OPTIONAL NOTES ================= */

    notes: {
      type: String,
      trim: true,
    },

    /* ================= STATS (DENORMALIZED) ================= */

    totalProperties: {
      type: Number,
      default: 0,
    },

    totalPremiumProperties: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

/* ================= INDEXES ================= */

BuilderSchema.index({ companyName: 'text', contactPerson: 'text' });

module.exports = mongoose.model('Builder', BuilderSchema);
