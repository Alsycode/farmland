const mongoose = require('mongoose');

/* ================= PACKAGE ================= */

const PackageSchema = new mongoose.Schema(
  {
    /* ===== CORE ===== */

    name: {
      type: String,
      required: true,
      trim: true,
      unique: true // Basic / Premium
    },

    description: {
      type: String,
      trim: true
    },

    price: {
      type: Number,
      required: true
    },

    durationDays: {
      type: Number,
      required: true
      // example: 30, 90, 180
    },

    isActive: {
      type: Boolean,
      default: true
    },

    /* ===== LIMITS ===== */

    limits: {
      maxImages: {
        type: Number,
        required: true,
        default: 3
      },

      maxVideos: {
        type: Number,
        default: 0
      }
    },

    /* ===== FEATURES ===== */

    features: {
      videoAllowed: {
        type: Boolean,
        default: false
      },

      showContact: {
        type: Boolean,
        default: false
      },

      showExactLocation: {
        type: Boolean,
        default: false
      },

      showDocuments: {
        type: Boolean,
        default: false
      },

      analyticsEnabled: {
        type: Boolean,
        default: false
      }
    },

    /* ===== VISIBILITY ===== */

    visibility: {
      priorityRank: {
        type: Number,
        default: 0
        // 0 = normal
        // 100 = premium
      },

      showOnHomepage: {
        type: Boolean,
        default: false
      },

      featured: {
        type: Boolean,
        default: false
      }
    }
  },
  { timestamps: true }
);

/* ================= INDEXES ================= */

PackageSchema.index({ name: 1 });
PackageSchema.index({ isActive: 1 });

module.exports = mongoose.model('Package', PackageSchema);
