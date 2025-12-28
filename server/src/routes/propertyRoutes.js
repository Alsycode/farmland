// path: src/routes/propertyRoutes.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const { body, param, query } = require('express-validator');
const optionalAuth = require("../middleware/optionalAuth")
const asyncHandler = require('../middleware/asyncHandler');
const { validate } = require('../middleware/validation');
const { authenticate, requireRole } = require('../middleware/authMiddleware');
const {
  createProperty,
  getProperty,
  listProperties,
  updateProperty,
  deleteProperty,
  deleteImage,
  getTrendingProperties,
  getFeaturedProperties,
  getUpcomingProperties
} = require('../controllers/propertyController');

console.log('Property controllers:', {
  createProperty: !!createProperty,
  getProperty: !!getProperty,
  listProperties: !!listProperties,
  updateProperty: !!updateProperty,
  deleteProperty: !!deleteProperty,
  deleteImage: !!deleteImage
});

const router = express.Router();

/**
 * Ensure upload directory exists
 */
const UPLOAD_DIR = path.join(process.cwd(), 'uploads', 'listings');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

/**
 * Simple local multer storage for now (PART 8 will provide S3 adapter and stricter checks)
 */
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname) || '';
    const base = path.basename(file.originalname, ext).replace(/\s+/g, '-').toLowerCase();
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${base}-${unique}${ext}`);
  }
});

/**
 * NOTE: In PART 8 we'll add file type/size filtering and virus scanning.
 * For now accept up to 6 images per listing.
 */
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } }); // 5MB per file

/**
 * Routes:
 */

// Create property (auth: any authenticated user)
router.post(
  '/',
  authenticate,

  [
    body('title')
      .isLength({ min: 3 })
      .withMessage('Title must be at least 3 characters'),

    body('description')
      .isLength({ min: 50 })
      .withMessage('Description must be at least 50 characters'),

    body('price')
      .isNumeric()
      .withMessage('Price is required and must be numeric'),

    body('seoTitle')
      .isLength({ min: 10, max: 60 })
      .withMessage('SEO title must be 10–60 characters'),

    body('seoDescription')
      .isLength({ min: 50, max: 160 })
      .withMessage('SEO description must be 50–160 characters'),

    body('status')
      .optional()
      .isIn(['draft', 'published'])
      .withMessage('Invalid status'),

    validate
  ],

  upload.array('images', 6),

  asyncHandler(createProperty)
);

// Get property by id (public)
router.get(
  '/type/trending',
  asyncHandler(getTrendingProperties)
);

router.get(
  '/type/featured',
  asyncHandler(getFeaturedProperties)
);

router.get(
  '/type/upcoming',
  asyncHandler(getUpcomingProperties)
);
router.get(
  '/:id',
  [ param('id').isMongoId().withMessage('Invalid property id'), validate ],
  asyncHandler(getProperty)
);

// List properties (public, with filters)
router.get(
  '/',
  optionalAuth, // 👈 key line
  [
    query('page').optional().isInt({ min: 1 }).toInt(),
    query('limit').optional().isInt({ min: 1 }).toInt(),
    query('minPrice').optional().isNumeric(),
    query('maxPrice').optional().isNumeric(),
    validate
  ],
  asyncHandler(listProperties)
);

// Update property (owner or manager/admin)
router.put(
  '/:id',
  authenticate,
  [
    param('id').isMongoId().withMessage('Invalid property id'),
    // allow partial updates, validate if present
    body('price').optional().isNumeric(),
    body('title').optional().isLength({ min: 3 }),
    validate
  ],
  upload.array('images', 6),
  asyncHandler(updateProperty)
);

// Delete property (owner or manager/admin)
router.delete(
  '/:id',
  authenticate,
  [ param('id').isMongoId().withMessage('Invalid property id'), validate ],
  asyncHandler(deleteProperty)
);

// Delete single image from property
router.delete(
  '/:id/images/:filename',
  authenticate,
  [ param('id').isMongoId().withMessage('Invalid property id'), validate ],
  asyncHandler(deleteImage)
);

/**
 * Extra: publish/unpublish endpoints (manager/admin only) - convenience
 */
router.post(
  '/:id/publish',
  authenticate,
  requireRole('manager', 'admin'),
  [ param('id').isMongoId().withMessage('Invalid property id'), validate ],
  asyncHandler(async (req, res, next) => {
    const Property = require('../models/Property');
    const { id } = req.params;
    const prop = await Property.findByIdAndUpdate(id, { status: 'published' }, { new: true });
    if (!prop) return res.status(404).json({ ok: false, error: 'Property not found' });
    return res.json({ ok: true, property: prop });
  })
);

module.exports = router;
