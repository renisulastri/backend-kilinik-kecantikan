
const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error: {
      message: 'Terlalu banyak percobaan login. Silakan coba lagi nanti.',
      code: 'TOO_MANY_REQUESTS'
    }
  }
});

module.exports = {
  loginLimiter
};
