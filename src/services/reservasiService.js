
const repository = require('../repositories/reservasiRepository');
const prisma = require('../db');

const statusValid = [
  'MENUNGGU',
  'DIKONFIRMASI',
  'SELESAI',
  'DIBATALKAN',
];

const getAll = async () => {
  return await repository.findAll();
};

const getById = async (id) => {
  const reservasi = await repository.findById(id);

  if (!reservasi) {
    throw new Error('Data reservasi tidak ditemukan');
  }

  return reservasi;
};

const create = async (data) => {
  const customerId = Number(data.customer_id);
  const treatmentId = Number(data.treatment_id);
  const terapisId = data.terapis_id
    ? Number(data.terapis_id)
    : null;

  if (
    !customerId ||
    !treatmentId ||
    !data.tanggal ||
    !data.jam
  ) {
    throw new Error('Customer, treatment, tanggal, dan jam wajib diisi');
  }

  const customer = await prisma.customer.findUnique({
    where: { id: customerId },
  });

  if (!customer) {
    throw new Error('Customer tidak ditemukan');
  }

  const treatment = await prisma.treatment.findUnique({
    where: { id: treatmentId },
  });

  if (!treatment) {
    throw new Error('Treatment tidak ditemukan');
  }

  if (terapisId) {
    const terapis = await prisma.terapis.findUnique({
      where: { id: terapisId },
    });

    if (!terapis || !terapis.status) {
      throw new Error('Terapis tidak ditemukan atau tidak aktif');
    }
  }

  const tanggal = new Date(`${data.tanggal}T00:00:00.000Z`);

  if (Number.isNaN(tanggal.getTime())) {
    throw new Error('Format tanggal tidak valid');
  }

  if (data.jam.length !== 5) {
    throw new Error('Format jam harus HH:mm');
  }

  const status = data.status || 'MENUNGGU';

  if (!statusValid.includes(status)) {
    throw new Error('Status reservasi tidak valid');
  }

  return await repository.create({
    customer_id: customerId,
    treatment_id: treatmentId,
    terapis_id: terapisId,
    tanggal,
    jam: data.jam,
    status,
    catatan: data.catatan || null,
  });
};

const update = async (id, data) => {
  await getById(id);

  const updateData = {};

  if (data.customer_id !== undefined) {
    const customerId = Number(data.customer_id);

    if (!await prisma.customer.findUnique({
      where: { id: customerId },
    })) {
      throw new Error('Customer tidak ditemukan');
    }

    updateData.customer_id = customerId;
  }

  if (data.treatment_id !== undefined) {
    const treatmentId = Number(data.treatment_id);

    if (!await prisma.treatment.findUnique({
      where: { id: treatmentId },
    })) {
      throw new Error('Treatment tidak ditemukan');
    }

    updateData.treatment_id = treatmentId;
  }

  if (data.terapis_id !== undefined) {
    if (data.terapis_id === null || data.terapis_id === '') {
      updateData.terapis_id = null;
    } else {
      const terapisId = Number(data.terapis_id);
      const terapis = await prisma.terapis.findUnique({
        where: { id: terapisId },
      });

      if (!terapis || !terapis.status) {
        throw new Error('Terapis tidak ditemukan atau tidak aktif');
      }

      updateData.terapis_id = terapisId;
    }
  }

  if (data.tanggal !== undefined) {
    const tanggal = new Date(`${data.tanggal}T00:00:00.000Z`);

    if (Number.isNaN(tanggal.getTime())) {
      throw new Error('Format tanggal tidak valid');
    }

    updateData.tanggal = tanggal;
  }

  if (data.jam !== undefined) updateData.jam = data.jam;

  if (data.status !== undefined) {
    if (!statusValid.includes(data.status)) {
      throw new Error('Status reservasi tidak valid');
    }

    updateData.status = data.status;
  }

  if (data.catatan !== undefined) {
    updateData.catatan = data.catatan;
  }

  return await repository.update(id, updateData);
};

const remove = async (id) => {
  const reservasi = await getById(id);

  if (reservasi.pembayaran) {
    throw new Error('Reservasi memiliki pembayaran dan tidak dapat dihapus');
  }

  return await repository.remove(id);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
