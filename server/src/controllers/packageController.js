const Package = require('../models/Package');

/* ================= LIST ================= */
exports.listPackages = async (req, res) => {
  const packages = await Package.find()
    .sort({ price: 1 })
    .lean();

  res.json({ ok: true, packages });
};

/* ================= GET BY ID ================= */
exports.getPackageById = async (req, res) => {
  const pkg = await Package.findById(req.params.id);
  if (!pkg) {
    return res.status(404).json({ ok: false, message: 'Package not found' });
  }
  res.json({ ok: true, package: pkg });
};

/* ================= CREATE ================= */
exports.createPackage = async (req, res) => {
  const pkg = await Package.create(req.body);
  res.status(201).json({ ok: true, package: pkg });
};

/* ================= UPDATE ================= */
exports.updatePackage = async (req, res) => {
  const pkg = await Package.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!pkg) {
    return res.status(404).json({ ok: false, message: 'Package not found' });
  }

  res.json({ ok: true, package: pkg });
};

/* ================= DELETE ================= */
exports.deletePackage = async (req, res) => {
  const pkg = await Package.findByIdAndDelete(req.params.id);

  if (!pkg) {
    return res.status(404).json({ ok: false, message: 'Package not found' });
  }

  res.json({ ok: true });
};
