// path: src/controllers/builderController.js
const Builder = require('../models/Builder');
const Property = require('../models/Property');
const { validationResult } = require('express-validator');
const User = require("../models/User");
const mongoose = require('mongoose');
// ─────────────────────────────────────────────────────────────────────────────
// PUBLIC CONTROLLERS (for main website / frontend)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * GET /api/builders
 * List only verified builders for public display
 */
exports.listPublicBuilders = async (req, res) => {
  try {
    const builders = await Builder.find()
      .sort({ createdAt: -1 })
      .select(
        'companyName contactPerson phone whatsapp website totalProperties totalPremiumProperties createdAt'
      );

    res.json({ ok: true, builders });
  } catch (err) {
    console.error('Error listing all builders:', err);
    res.status(500).json({
      ok: false,
      message: 'Failed to fetch builders',
    });
  }
};
/**
 * GET /api/builders/:id
 * Get sanitized public profile of a builder
 */
exports.getPublicBuilderProfile = async (req, res) => {
  try {
    const builder = await Builder.findById(req.params.id)
      .select(
        '-notes -verificationDocuments -user' // hide sensitive/internal fields
      )
      .populate('user', 'name'); // optional: only public name

    if (!builder || builder.verificationStatus !== 'verified') {
      return res.status(404).json({
        ok: false,
        message: 'Builder not found or not verified',
      });
    }

    res.json({ ok: true, builder });
  } catch (err) {
    console.error('Error fetching public builder profile:', err);
    res.status(500).json({ ok: false, message: 'Server error' });
  }
};

/**
 * GET /api/builders/:id/properties
 * Get only published & active properties of this builder
 */
// controllers/builderController.js
exports.getPublicBuilderProperties = async (req, res, next) => {
  try {
 const builderId = new mongoose.Types.ObjectId(req.params.id);
    const {
      page = 1,
      limit = 12,
      q,
      listingType,
      amenities,
      minPrice,
      maxPrice,
      minArea,
      maxArea,
      sort = 'createdAt:desc'
    } = req.query;

    /* ================= BASE FILTER ================= */
    const filters = {
      status: 'published',
      builder: builderId // ✅ THIS IS THE KEY
    };

    /* ================= TEXT SEARCH ================= */
    if (q) {
      filters.$text = { $search: q };
    }

    /* ================= LISTING TYPE ================= */
    if (listingType) {
      filters.listingType = { $in: listingType.split(',') };
    }

    /* ================= AMENITIES ================= */
    if (amenities) {
      filters.amenities = { $all: amenities.split(',') };
    }

    /* ================= PRICE ================= */
    if (minPrice || maxPrice) {
      filters.price = {};
      if (minPrice) filters.price.$gte = Number(minPrice);
      if (maxPrice) filters.price.$lte = Number(maxPrice);
    }

    /* ================= AREA ================= */
    if (minArea || maxArea) {
      filters.area = {};
      if (minArea) filters.area.$gte = Number(minArea);
      if (maxArea) filters.area.$lte = Number(maxArea);
    }

    /* ================= PAGINATION ================= */
    const pageNum = Math.max(Number(page), 1);
    const perPage = Math.min(Number(limit), 100);
    const skip = (pageNum - 1) * perPage;

    const [items, total] = await Promise.all([
      Property.find(filters)
        .sort(sort.replace(':', ' '))
        .skip(skip)
        .limit(perPage)
        .lean(),
      Property.countDocuments(filters)
    ]);

    return res.json({
      ok: true,
      meta: {
        page: pageNum,
        perPage,
        total,
        totalPages: Math.ceil(total / perPage)
      },
      items
    });
  } catch (err) {
    next(err);
  }
};


// ─────────────────────────────────────────────────────────────────────────────
// ADMIN CONTROLLERS (protected - admin/manager only)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * GET /api/builders/admin
 * Full list of all builders (admin view)
 */
exports.getAllBuilders = async (req, res) => {
  try {
    const builders = await Builder.find()
      .sort({ createdAt: -1 })
      .select(
        'companyName contactPerson phone whatsapp website totalProperties totalPremiumProperties createdAt'
      );

    res.json({ ok: true, builders });
  } catch (err) {
    console.error('Error listing all builders:', err);
    res.status(500).json({
      ok: false,
      message: 'Failed to fetch builders',
    });
  }
};


/**
 * GET /api/builders/admin/:id
 * Get complete builder details (including private fields)
 */
exports.getBuilderById = async (req, res) => {
  try {
    const builder = await Builder.findById(req.params.id);

    if (!builder) {
      return res
        .status(404)
        .json({ ok: false, message: 'Builder not found' });
    }

    res.json({ ok: true, builder });
  } catch (err) {
    console.error('Error fetching builder:', err);
    res.status(500).json({
      ok: false,
      message: 'Failed to fetch builder',
    });
  }
};


/**
 * POST /api/builders/admin
 * Create new builder profile
 */
exports.createBuilder = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ ok: false, errors: errors.array() });
  }

  const {
    name,
    email,
    password,
    companyName,
    contactPerson,
    phone,
    whatsapp,
    website,
  } = req.body;

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // 1. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(409)
        .json({ ok: false, message: "User already exists" });
    }

    // 2. Create user with builder role
    const user = await User.create(
      [
        {
          name,
          email,
          password,
          role: "builder",
        },
      ],
      { session }
    );

    // 3. Create builder profile
    const builder = await Builder.create(
      [
        {
          user: user[0]._id,
          companyName,
          contactPerson,
          phone,
          whatsapp,
          website,
        },
      ],
      { session }
    );

    await session.commitTransaction();
    session.endSession();

    const populatedBuilder = await Builder.findById(builder[0]._id).populate(
      "user",
      "name email role"
    );

    res.status(201).json({ ok: true, builder: populatedBuilder });
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    console.error(err);
    res.status(500).json({ ok: false, message: "Failed to create builder" });
  }
};

/**
 * PATCH /api/builders/admin/:id
 * Update builder
 */
exports.updateBuilder = async (req, res) => {
  try {
    const builder = await Builder.findById(req.params.id);
    if (!builder) {
      return res.status(404).json({ ok: false, message: 'Builder not found' });
    }

    const allowed = [
      'companyName',
      'contactPerson',
      'phone',
      'whatsapp',
      'website',
      'verificationStatus',
      'notes',
    ];

    allowed.forEach((field) => {
      if (req.body[field] !== undefined) {
        builder[field] = req.body[field];
      }
    });

    await builder.save();

    const updated = await Builder.findById(builder._id).populate(
      'user',
      'name email'
    );

    res.json({ ok: true, builder: updated });
  } catch (err) {
    console.error('Error updating builder:', err);
    res.status(500).json({ ok: false, message: 'Update failed' });
  }
};

/**
 * DELETE /api/builders/admin/:id
 * Delete builder (only if no properties exist)
 */
exports.deleteBuilder = async (req, res) => {
  try {
    const builder = await Builder.findById(req.params.id);
    if (!builder) {
      return res.status(404).json({ ok: false, message: 'Builder not found' });
    }

    const propertyCount = await Property.countDocuments({ owner: builder.user });
    if (propertyCount > 0) {
      return res.status(400).json({
        ok: false,
        message: `Cannot delete builder with ${propertyCount} associated properties`,
      });
    }

    await builder.deleteOne();

    res.json({ ok: true, message: 'Builder deleted successfully' });
  } catch (err) {
    console.error('Error deleting builder:', err);
    res.status(500).json({ ok: false, message: 'Delete failed' });
  }
};