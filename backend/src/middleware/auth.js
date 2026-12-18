const jwt = require('jsonwebtoken');
const env = require('../config/env');

const auth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'Authentication required. Token is missing or invalid'
      });
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return res.status(401).json({
        error: 'Authentication required. Token is missing or invalid'
      });
    }

    const decoded = jwt.verify(token, env.JWT_SECRET);
    req.userId = decoded.userId;
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      error: 'Authentication required. Token is missing or invalid'
    });
  }
};

module.exports = auth;
