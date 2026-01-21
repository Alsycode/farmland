// path: src/routes/builders.js
const express = require('express');
const router = express.Router();

const builderController = require('../controllers/builderController');
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');
const { body, param } = require('express-validator');

// ----------------------------------
// ADMIN BUILDER ROUTES (Protected) - MUST COME FIRST!
// ----------------------------------

/**
 * GET /api/builders/admin
 * List ALL builders (including pending/rejected) - admin view
 */
router.get(
  '/admin',
  protect,
  requireRole('admin', 'manager'),
  builderController.getAllBuilders
);

/**
 * GET /api/builders/admin/:id
 * Get full detailed builder information
 */
router.get(
  '/admin/:id',
  protect,
  requireRole('admin', 'manager'),
  [
    param('id').isMongoId().withMessage('Invalid builder ID'),
  ],
  builderController.getBuilderById
);

/**
 * POST /api/builders/admin
 */
router.post(
  '/admin',
  protect,
  requireRole(['admin', 'manager']),
  [
    body('userId').isMongoId().withMessage('Valid user ID is required'),
    body('companyName').trim().notEmpty().withMessage('Company name is required'),
    body('contactPerson').optional().trim().isString(),
    body('phone').optional().trim().isMobilePhone(),
    body('whatsapp').optional().trim().isMobilePhone(),
    body('website').optional().trim().isURL(),
    body('verificationStatus')
      .optional()
      .isIn(['pending', 'verified', 'rejected'])
      .withMessage('Invalid verification status'),
  ],
  builderController.createBuilder
);

/**
 * PATCH /api/builders/admin/:id
 */
router.patch(
  '/admin/:id',
  protect,
  requireRole(['admin', 'manager']),
  [
    param('id').isMongoId().withMessage('Invalid builder ID'),
  ],
  builderController.updateBuilder
);

/**
 * DELETE /api/builders/admin/:id
 */
router.delete(
  '/admin/:id',
  protect,
  requireRole(['admin']),
  [
    param('id').isMongoId().withMessage('Invalid builder ID'),
  ],
  builderController.deleteBuilder
);

// ----------------------------------
// PUBLIC BUILDER ROUTES - MUST COME AFTER ADMIN
// ----------------------------------

/**
 * GET /api/builders
 * List verified builders
 */
router.get('/', builderController.listPublicBuilders);

/**
 * GET /api/builders/:id
 * Public builder profile
 */
router.get(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid builder ID'),
  ],
  builderController.getPublicBuilderProfile
);

/**
 * GET /api/builders/:id/properties
 */
router.get(
  '/:id/properties',
  [
    param('id').isMongoId().withMessage('Invalid builder ID'),
  ],
  builderController.getPublicBuilderProperties
);

module.exports = router;