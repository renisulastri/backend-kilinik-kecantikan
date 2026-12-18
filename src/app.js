
const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerUi = require('swagger-ui-express');

// CONFIG DAN SWAGGER
const config = require('./config');
const swaggerSpec = require('./docs/swagger');

// MIDDLEWARE
const authMiddleware = require('./middleware/auth');
const rateLimitMiddleware = require('./middleware/rateLimit');
const { errorHandler } = require('./middleware/errorHandler');

// HANDLERS
const authHandler = require('./handlers/authHandler');

// ROUTES
const profileRoutes = require('./routes/profile');
const treatmentRoutes = require('./routes/treatment');
const customerRoutes = require('./routes/customer');

const app = express();

// MIDDLEWARE UTAMA
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// LOG REQUEST
app.use((req, res, next) => {
  console.log('METHOD:', req.method);
  console.log('URL:', req.url);
  console.log('BODY:', req.body);
  next();
});

// MIDDLEWARE AUTH
const requireAuth = authMiddleware.requireAuth;
const loginLimiter = rateLimitMiddleware.loginLimiter;

// SWAGGER
app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// AUTH ROUTES
app.post('/api/auth/register', authHandler.register);
app.post('/api/auth/login', loginLimiter, authHandler.login);
app.post('/api/auth/logout', requireAuth, authHandler.logout);
app.get('/api/auth/verify', authHandler.verifyToken);
app.get('/api/auth/me', requireAuth, authHandler.me);

// PROFILE ROUTES
app.use('/api/profile', profileRoutes);

// TREATMENT ROUTES
app.use('/api/treatment', treatmentRoutes);

// CUSTOMER ROUTES
app.use('/api/customer', customerRoutes);

// UPLOADS
app.use('/uploads', express.static(path.resolve(config.uploadDir)));

// HEALTH CHECK
app.get('/healthz', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Klinik Kecantikan berjalan'
  });
});

// ERROR HANDLER
app.use(errorHandler);

// ROUTE TIDAK DITEMUKAN
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint tidak ditemukan'
  });
});

module.exports = app;
