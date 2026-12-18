
const jwt = require('jsonwebtoken');

const requireAuth = (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({
        success: false,
        message: 'Token autentikasi tidak ditemukan',
      });
    }

    const token = authorization.startsWith('Bearer ')
      ? authorization.split(' ')[1]
      : authorization;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Token tidak boleh kosong',
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      { algorithms: ['HS256'] }
    );

    req.userId = Number(decoded.sub);

    if (!Number.isInteger(req.userId) || req.userId <= 0) {
      return res.status(401).json({
        success: false,
        message: 'ID pengguna pada token tidak valid',
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token tidak valid atau sudah kedaluwarsa',
    });
  }
};

module.exports = requireAuth;
