const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async function optionalAuth(req, res, next) {
    console.log("🔥 optionalAuth HIT");
  try {
    
    const token =
      req.cookies?.token ||
      req.headers.authorization?.split(' ')[1];

    if (!token) return next();

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("decodedddddddddddddddddddd",decoded)
    if (!decoded?.id) return next();
console.log("decodedddddddddddddddddddd",decoded)
    const user = await User.findById(decoded.id).select('_id email');
    if (user) req.user = user;

    return next();
  } catch (err) {
    // Invalid token → treat as guest
    return next();
  }
};
