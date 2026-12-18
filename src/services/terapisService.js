
const repository = require('../repositories/terapisRepository');

const getAll = async () => {
  return await repository.findAll();
};

const getById = async (id) => {
  const terapis = await repository.findById(id);

  if (!terapis) {
    throw new Error('Data terapis tidak ditemukan');
  }

  return terapis;
};

const create = async (data) => {
  if (!data.nama || !data.keahlian || !data.no_telepon) {
    throw new Error('Nama, keahlian, dan nomor telepon wajib diisi');
  }

  return await repository.create({
    nama: data.nama,
    keahlian: data.keahlian,
    no_telepon: data.no_telepon,
    status: data.status === undefined ? true : Boolean(data.status),
  });
};

const update = async (id, data) => {
  await getById(id);

  const updateData = {};

  if (data.nama !== undefined) updateData.nama = data.nama;
  if (data.keahlian !== undefined) updateData.keahlian = data.keahlian;
  if (data.no_telepon !== undefined) {
    updateData.no_telepon = data.no_telepon;
  }
  if (data.status !== undefined) {
    updateData.status = Boolean(data.status);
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
