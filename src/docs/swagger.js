
const user = require('./user');
const treatment = require('./treatment');
const customer = require('./customer');

const swaggerSpec = {
  openapi: '3.0.0',

  info: {
    title: 'API Klinik Kecantikan',
    version: '1.0.0',
    description: 'Dokumentasi REST API Klinik Kecantikan'
  },

  servers: [
    {
      url: 'http://localhost:8080',
      description: 'Local Server'
    }
  ],

  tags: [],
  paths: {},

  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    }
  }
};

const modules = [user, treatment, customer];

modules.forEach((modul) => {
  if (modul.tag) {
    swaggerSpec.tags.push(
      typeof modul.tag === 'string'
        ? { name: modul.tag }
        : modul.tag
    );
  }

  Object.assign(swaggerSpec.paths, modul.paths || {});
});

module.exports = swaggerSpec;
