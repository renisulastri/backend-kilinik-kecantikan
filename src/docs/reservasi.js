
const crudDocs = require('./crud');

module.exports = crudDocs({
  tag: 'Reservasi',
  path: 'api/reservasi',
  properties: {
    customer_id: {
      type: 'integer',
      example: 1
    },
    treatment_id: {
      type: 'integer',
      example: 1
    },
    terapis_id: {
      type: 'integer',
      nullable: true,
      example: 1
    },
    tanggal: {
      type: 'string',
      format: 'date',
      example: '2026-12-15'
    },
    jam: {
      type: 'string',
      maxLength: 5,
      example: '10:00'
    },
    status: {
      type: 'string',
      enum: [
        'MENUNGGU',
        'DIKONFIRMASI',
        'SELESAI',
        'DIBATALKAN'
      ],
      example: 'MENUNGGU'
    },
    catatan: {
      type: 'string',
      example: 'Pelanggan ingin facial brightening'
    }
  },
  required: [
    'customer_id',
    'treatment_id',
    'tanggal',
    'jam'
  ]
});
