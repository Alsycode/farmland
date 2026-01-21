// path: src/middleware/roleMiddleware.js

const ApiError = require('../utils/ApiError');

/**
 * requireRole(...allowedRoles)
 * Usage:
 *   requireRole('admin')
 *   requireRole('admin', 'manager')
 *
 * Assumes:
 * - authMiddleware.protect has already run
 * - req.user exists
 * - req.user.role contains role string
 */
exports.requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    console.log("DEBUG - req.user:", req.user);
    console.log("DEBUG - req.user?.role:", req.user?.role);
    console.log("DEBUG - typeof req.user?.role:", typeof req.user?.role);

    if (!req.user || !req.user.role) {
      return next(new ApiError(401, 'Authentication required'));
    }

    // Force to string and trim + lowercase for safety
    const userRole = String(req.user.role || '').trim().toLowerCase();

    // Also normalize allowed roles
    const normalizedAllowed = allowedRoles.map(r => String(r).trim().toLowerCase());

    console.log("DEBUG - normalized user role:", userRole);
    console.log("DEBUG - normalized allowed:", normalizedAllowed);
    console.log("DEBUG - includes?", normalizedAllowed.includes(userRole));

    if (!normalizedAllowed.includes(userRole)) {
      return next(
        new ApiError(
          403,
          `Access denied. Required role: ${allowedRoles.join(', ')}`
        )
      );
    }

    next();
  };
};
