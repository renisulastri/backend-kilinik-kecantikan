
const crudDocs = require('./crud');

module.exports = crudDocs({
  tag: 'Pembayaran',
  path: 'api/pembayaran',
  properties: {
    reservasi_id: {
      type: 'integer',
      example: 1
    },
    total_bayar: {
      type: 'number',
      example: 150000
    },
    metode_pembayaran: {
      type: 'string',
      maxLength: 50,
      example: 'Transfer Bank'
    },
    status_pembayaran: {
      type: 'string',
      enum: ['BELUM_BAYAR', 'LUNAS', 'GAGAL'],
      example: 'BELUM_BAYAR'
    },
    tanggal_pembayaran: {
      type: 'string',
      format: 'date-time',
      example: '2026-12-15T10:30:00Z'
    }
  },
  required: ['reservasi_id', 'total_bayar']
});
