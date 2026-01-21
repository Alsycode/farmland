const express = require('express');
const { body, param, query } = require('express-validator');

const asyncHandler = require('../middleware/asyncHandler');
const { validate } = require('../middleware/validation');
const { authenticate, requireRole } = require('../middleware/authMiddleware');


const {
  listPackages,
  getPackageById,
  createPackage,
  updatePackage,
  deletePackage
} = require('../controllers/packageController');
const router = express.Router();

/**
 * Routes:
 */

// List packages (admin / manager only)
router.get(
  '/',
  authenticate,
  requireRole('admin', 'manager'),

  [
    // optional future filters
    query('active').optional().isBoolean().toBoolean(),
    validate
  ],

  asyncHandler(listPackages)
);

router.get(
  '/:id',
  authenticate,
  requireRole('admin', 'manager'),
  [param('id').isMongoId(), validate],
  asyncHandler(getPackageById)
);

/* ================= CREATE ================= */
router.post(
  '/',
  authenticate,
  requireRole('admin'),
  [
    body('name').notEmpty(),
    body('price').isNumeric(),
    body('durationDays').isInt({ min: 1 }),
    body('limits.maxImages').isInt({ min: 1 }),
    validate
  ],
  asyncHandler(createPackage)
);

/* ================= UPDATE ================= */
router.put(
  '/:id',
  authenticate,
  requireRole('admin'),
  [param('id').isMongoId(), validate],
  asyncHandler(updatePackage)
);

/* ================= DELETE ================= */
router.delete(
  '/:id',
  authenticate,
  requireRole('admin'),
  [param('id').isMongoId(), validate],
  asyncHandler(deletePackage)
);

module.exports = router;
