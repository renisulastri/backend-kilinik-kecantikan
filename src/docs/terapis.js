
const crudDocs = require('./crud');

module.exports = crudDocs({
  tag: 'Terapis',
  path: 'api/terapis',
  properties: {
    nama: {
      type: 'string',
      maxLength: 100,
      example: 'Siti Aminah'
    },
    keahlian: {
      type: 'string',
      maxLength: 100,
      example: 'Facial Treatment'
    },
    no_telepon: {
      type: 'string',
      maxLength: 20,
      example: '081234567890'
    },
    status: {
      type: 'boolean',
      example: true
    }
  },
  required: ['nama', 'keahlian', 'no_telepon']
});
