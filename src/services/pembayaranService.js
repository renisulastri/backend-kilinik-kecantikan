
const repository = require('../repositories/pembayaranRepository');
const prisma = require('../db');

const statusValid = [
  'BELUM_BAYAR',
  'LUNAS',
  'GAGAL',
];

const getAll = async () => {
  return await repository.findAll();
};

const getById = async (id) => {
  const pembayaran = await repository.findById(id);

  if (!pembayaran) {
    throw new Error('Data pembayaran tidak ditemukan');
  }

  return pembayaran;
};

const create = async (data) => {
  const reservasiId = Number(data.reservasi_id);
  const totalBayar = Number(data.total_bayar);

  if (!reservasiId || data.total_bayar === undefined) {
    throw new Error('Reservasi dan total pembayaran wajib diisi');
  }

  if (!Number.isFinite(totalBayar) || totalBayar < 0) {
    throw new Error('Total pembayaran tidak valid');
  }

  const reservasi = await prisma.reservasi.findUnique({
    where: { id: reservasiId },
  });

  if (!reservasi) {
    throw new Error('Reservasi tidak ditemukan');
  }

  const existing = await prisma.pembayaran.findUnique({
    where: { reservasi_id: reservasiId },
  });

  if (existing) {
    throw new Error('Pembayaran untuk reservasi ini sudah tersedia');
  }

  const status = data.status || 'BELUM_BAYAR';

  if (!statusValid.includes(status)) {
    throw new Error('Status pembayaran tidak valid');
  }

  return await repository.create({
    reservasi_id: reservasiId,
    total_bayar: totalBayar,
    metode_pembayaran: data.metode_pembayaran || null,
    status,
    tanggal_pembayaran: status === 'LUNAS' ? new Date() : null,
  });
};

const update = async (id, data) => {
  await getById(id);

  const updateData = {};

  if (data.total_bayar !== undefined) {
    const total = Number(data.total_bayar);

    if (!Number.isFinite(total) || total < 0) {
      throw new Error('Total pembayaran tidak valid');
    }

    updateData.total_bayar = total;
  }

  if (data.metode_pembayaran !== undefined) {
    updateData.metode_pembayaran = data.metode_pembayaran;
  }

  if (data.status !== undefined) {
    if (!statusValid.includes(data.status)) {
      throw new Error('Status pembayaran tidak valid');
    }

    updateData.status = data.status;
    updateData.tanggal_pembayaran =
      data.status === 'LUNAS' ? new Date() : null;
  }

  return await repository.update(id, updateData);
};

const remove = async (id) => {
  await getById(id);
  return await repository.remove(id);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
