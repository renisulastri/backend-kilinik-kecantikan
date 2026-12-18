
const crudDocs = require('./crud');

module.exports = crudDocs({
  tag: 'Customer',
  path: 'api/customer',
  properties: {
    nama: {
      type: 'string',
      maxLength: 100,
      example: 'Reni Sulastri'
    },
    email: {
      type: 'string',
      format: 'email',
      example: 'reni@gmail.com'
    },
    no_telepon: {
      type: 'string',
      maxLength: 20,
      example: '081234567890'
    },
    alamat: {
      type: 'string',
      example: 'Bandar Lampung'
    },
    tanggal_lahir: {
      type: 'string',
      format: 'date',
      example: '2004-05-20'
    }
  },
  required: ['nama', 'no_telepon']
});
