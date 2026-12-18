
require('dotenv').config();

const config = {
  port: process.env.PORT || 8080,
  jwtSecret: process.env.JWT_SECRET,
  uploadDir: process.env.UPLOAD_DIR || './uploads'
};

module.exports = config;
