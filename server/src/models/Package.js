// src/models/Package.js

const mongoose = require('mongoose');

/* ================= PACKAGE ================= */

const PackageSchema = new mongoose.Schema(
  {
    /* ===== CORE ===== */

    name: {
      type: String,
      required: true,
      trim: true,
      unique: true // e.g., 'Basic', 'Premium'
    },

    description: {
      type: String,
      trim: true
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    durationDays: {
      type: Number,
      required: true,
      min: 1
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
        min: 1,
        default: 3
      }
      // maxVideos removed — now controlled via permissions.showVideo
    },

    /* ===== PERMISSIONS (what the user is allowed to do) ===== */

    permissions: {
      showVideo: {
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
      }
      // Removed showDocuments, analyticsEnabled — can be added later if needed
    },

    /* ===== VISIBILITY (how the listing appears on the site) ===== */

    visibility: {
      priorityRank: {
        type: Number,
        default: 0
        // Higher = appears higher in search/results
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
PackageSchema.index({ 'visibility.priorityRank': -1 }); // for sorting

module.exports = mongoose.model('Package', PackageSchema);