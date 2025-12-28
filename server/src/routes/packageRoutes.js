const express = require('express');
const { query } = require('express-validator');

const asyncHandler = require('../middleware/asyncHandler');
const { validate } = require('../middleware/validation');
const { authenticate, requireRole } = require('../middleware/authMiddleware');

const {
  listPackages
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

module.exports = router;
