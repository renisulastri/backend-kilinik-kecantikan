
module.exports = {
  tag: 'User',

  paths: {
    '/api/auth/register': {
      post: {
        tags: ['User'],
        summary: 'Registrasi akun',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['nama', 'email', 'password'],
                properties: {
                  nama: { type: 'string', example: 'Reni' },
                  email: { type: 'string', example: 'reni@gmail.com' },
                  password: { type: 'string', example: '123456' }
                }
              }
            }
          }
        },
        responses: {
          201: { description: 'Registrasi berhasil' },
          400: { description: 'Data tidak valid' }
        }
      }
    },

    '/api/auth/login': {
      post: {
        tags: ['User'],
        summary: 'Login pengguna',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', example: 'reni@gmail.com' },
                  password: { type: 'string', example: '123456' }
                }
              }
            }
          }
        },
        responses: {
          200: { description: 'Login berhasil' },
          401: { description: 'Email atau password salah' }
        }
      }
    },

    '/api/profile': {
      get: {
        tags: ['User'],
        summary: 'Melihat profil',
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: 'Profil berhasil ditampilkan' }
        }
      },

      put: {
        tags: ['User'],
        summary: 'Mengubah profil',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  nama: { type: 'string', example: 'Reni' },
                  email: { type: 'string', example: 'reni@gmail.com' }
                }
              }
            }
          }
        },
        responses: {
          200: { description: 'Profil berhasil diubah' }
        }
      }
    },

    '/api/profile/password': {
      put: {
        tags: ['User'],
        summary: 'Mengubah password',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['passwordLama', 'passwordBaru'],
                properties: {
                  passwordLama: { type: 'string', example: '123456' },
                  passwordBaru: { type: 'string', example: '654321' }
                }
              }
            }
          }
        },
        responses: {
          200: { description: 'Password berhasil diubah' }
        }
      }
    }
  }
};
