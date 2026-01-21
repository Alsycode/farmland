// path: src/models/Property.js
const mongoose = require('mongoose');
const Builder = require("../models/Builder")
/* ================= GEO ================= */

const GeoSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], index: '2dsphere' }
  },
  { _id: false }
);

/* ================= PROPERTY ================= */

const PropertySchema = new mongoose.Schema(
  {
    /* ===== CORE ===== */

    title: { type: String, required: true, trim: true, maxlength: 200 },

    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      index: true
    },

    description: { type: String, required: true, trim: true },

    /* ===== FILE-BASED CONTENT ===== */

 masterPlan: {
  url: { type: String, trim: true },
  key: { type: String },
  filename: { type: String },
  mimetype: { type: String },
  size: { type: Number }
},

descriptionFile: {
  url: { type: String, trim: true },
  key: { type: String },
  filename: { type: String },
  mimetype: { type: String },
  size: { type: Number }
},

    price: { type: Number, required: true },
    area: { type: Number },
    unit: { type: String, default: 'acre' },

    address: { type: String, required: true },
    location: GeoSchema,
 builder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Builder',
      required: true,
      index: true,
    },

    /* ===== MEDIA ===== */

    images: [
      {
        url: { type: String, required: true },
        filename: { type: String },
        alt: { type: String },
        uploadedAt: { type: Date, default: Date.now }
      }
    ],

    /* ===== NEW: VIDEOS (USED ONLY IF PACKAGE ALLOWS) ===== */

    videos: [
      {
        url: { type: String, trim: true },
        provider: { type: String, trim: true } // youtube / vimeo
      }
    ],

    /* ===== CLASSIFICATION ===== */

    amenities: [{ type: String }],

    facilities: [{ type: String }],

    listingType: {
      type: [{ type: String, enum: ['trending', 'featured', 'upcoming'] }],
      default: [],
      index: true
    },

    tags: [{ type: String }],

    /* ===== SEO (CRITICAL) ===== */

    seoTitle: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60
    },

    seoDescription: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160
    },

    canonicalUrl: { type: String, trim: true },

    /* ===== SEO SUPPORT ===== */

    highlights: [{ type: String, trim: true, maxlength: 120 }],

    nearby: [
      {
        label: { type: String, trim: true },
        distance: { type: String, trim: true }
      }
    ],

    legal: {
      landType: { type: String, trim: true },
      documentsClear: { type: Boolean, default: false },
      ownershipHistoryYears: { type: Number }
    },

    idealFor: [{ type: String, trim: true }],

    /* ===== STRUCTURED LAND DATA ===== */

    facing: { type: String, trim: true },

    waterSource: [{ type: String, trim: true }],

    roadType: { type: String, trim: true },
    electricityAvailability: { type: Boolean },

    /* ===== NEW: PACKAGE SNAPSHOT ===== */

    packageSnapshot: {
      packageId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Package',
        required: true
      },

      name: {
        type: String,
        required: true // Basic / Premium
      },
remindersSent: {
    fiveDay: { type: Boolean, default: false },
    oneDay: { type: Boolean, default: false }
  },
      visibility: {
        priorityRank: { type: Number, default: 0 },
        showOnHomepage: { type: Boolean, default: false },
        featured: { type: Boolean, default: false }
      },

      permissions: {
        showVideo: { type: Boolean, default: false },
        showContact: { type: Boolean, default: false },
        showExactLocation: { type: Boolean, default: false }
      },

      limits: {
        maxImages: { type: Number, default: 3 }
      },

      expiresAt: {
        type: Date,
        required: true
      }
    },

    /* ===== STATUS ===== */

    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'draft',
      index: true
    },

    views: { type: Number, default: 0 },

    metadata: mongoose.Schema.Types.Mixed
  },
  { timestamps: true }
);

/* ================= INDEXES ================= */

PropertySchema.index({
  title: 'text',
  description: 'text',
  address: 'text',
  tags: 'text',
  seoTitle: 'text',
  seoDescription: 'text'
});

PropertySchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Property', PropertySchema);
