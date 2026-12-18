
const authService = require('../services/auth.services');
const { ok } = require('../utils/response');

// REGISTER
async function register(req, res, next) {
  try {
    console.log('REGISTER HANDLER:', req.body);

    const { nama, email, password } = req.body || {};

    if (!nama || !email || !password || password.length < 6) {
      return res.status(400).json({
        error: {
          message: 'Nama, email, dan password minimal 6 karakter wajib diisi',
          code: 'BAD_REQUEST'
        }
      });
    }

    const user = await authService.register({
      nama,
      email,
      password
    });

    return ok(res, 201, user);
  } catch (err) {
    next(err);
  }
}

// LOGIN
async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        error: {
          message: 'Email dan password wajib diisi',
          code: 'BAD_REQUEST'
        }
      });
    }

    const result = await authService.login({
      email,
      password
    });

    return ok(res, 200, result);
  } catch (err) {
    next(err);
  }
}

// LOGOUT
async function logout(req, res, next) {
  try {
    const result = await authService.logout();
    return ok(res, 200, result);
  } catch (err) {
    next(err);
  }
}

// VERIFY TOKEN
async function verifyToken(req, res, next) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({
        message: 'Token tidak ditemukan'
      });
    }

    const token = authorization.startsWith('Bearer ')
      ? authorization.substring(7)
      : authorization;

    const decoded = await authService.verifyToken(token);

    const user = await authService.getCurrentUser(decoded.sub);

    return ok(res, 200, user);
  } catch (err) {
    next(err);
  }
}

// CEK USER LOGIN
async function me(req, res, next) {
  try {
    const user = await authService.getCurrentUser(req.userId);
    return ok(res, 200, user);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  register,
  login,
  logout,
  verifyToken,
  me
};
