
const jwt = require('jsonwebtoken');
const config = require('../config');

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';

  if (!header) {
    return res.status(401).json({
      error: {
        message: 'Token tidak ditemukan',
        code: 'UNAUTHORIZED'
      }
    });
  }

  const token = header.toLowerCase().startsWith('bearer ')
    ? header.slice(7).trim()
    : header.trim();

  if (!config.jwtSecret) {
    return res.status(500).json({
      error: {
        message: 'JWT_SECRET belum dikonfigurasi',
        code: 'SERVER_ERROR'
      }
    });
  }

  try {
    const payload = jwt.verify(token, config.jwtSecret, {
      algorithms: ['HS256']
    });

    req.userId = Number(payload.sub);

    if (!Number.isInteger(req.userId) || req.userId <= 0) {
      throw new Error('ID pengguna tidak valid');
    }

    next();
  } catch (error) {
    return res.status(401).json({
      error: {
        message: 'Token tidak valid atau sudah kedaluwarsa',
        code: 'UNAUTHORIZED'
      }
    });
  }
}

module.exports = { requireAuth };
