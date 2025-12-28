const Package = require('../models/Package');

/**
 * List active packages
 * GET /packages
 * Auth: admin / manager
 */
exports.listPackages = async (req, res) => {
  const packages = await Package.find({ isActive: true })
    .sort({ price: 1 })
    .lean();

  return res.json({
    ok: true,
    packages
  });
};
