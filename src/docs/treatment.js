
const crudDocs = require('./crud');

module.exports = crudDocs({
  tag: 'Treatment',
  path: 'api/treatment',
  properties: {
    nama: {
      type: 'string',
      example: 'Facial Brightening'
    },
    deskripsi: {
      type: 'string',
      nullable: true,
      example: 'Perawatan wajah 5 tahap'
    },
    durasi_menit: {
      type: 'integer',
      example: 60
    },
    harga: {
      type: 'number',
      example: 150000
    }
  },
  required: [
    'nama',
    'durasi_menit',
    'harga'
  ]
});
