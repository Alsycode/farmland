const { body } = require('express-validator');

exports.propertyValidators = [
  body('title')
    .trim()
    .isLength({ min: 3 })
    .withMessage('Title must be at least 3 characters'),

  body('description')
    .custom((value) => {
      if (!value) throw new Error('Description is required');
      const plain = value.replace(/<[^>]*>/g, '').trim();
      if (plain.length < 50) {
        throw new Error('Description must be at least 50 characters');
      }
      return true;
    }),

  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .bail()
    .isNumeric()
    .withMessage('Price must be numeric'),

  body('seoTitle')
    .trim()
    .isLength({ min: 10, max: 60 })
    .withMessage('SEO title must be 10–60 characters'),

  body('seoDescription')
    .trim()
    .isLength({ min: 50, max: 160 })
    .withMessage('SEO description must be 50–160 characters'),

  body('status')
    .optional()
    .isIn(['draft', 'published'])
    .withMessage('Invalid status')
];
