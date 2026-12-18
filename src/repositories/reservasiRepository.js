
const prisma = require('../db');

// Relasi data reservasi
const includeData = {
  customer: true,
  treatment: true,
  terapis: true,
  pembayaran: true,
};

// Menampilkan semua reservasi
const findAll = async () => {
  return await prisma.reservasi.findMany({
    include: includeData,
    orderBy: {
      id: 'desc',
    },
  });
};

// Mencari reservasi berdasarkan ID
const findById = async (id) => {
  return await prisma.reservasi.findUnique({
    where: {
      id: Number(id),
    },
    include: includeData,
  });
};

// Menambahkan reservasi
const create = async (data) => {
  return await prisma.reservasi.create({
    data,
    include: includeData,
  });
};

// Mengubah reservasi
const update = async (id, data) => {
  return await prisma.reservasi.update({
    where: {
      id: Number(id),
    },
    data,
    include: includeData,
  });
};

// Menghapus reservasi
const remove = async (id) => {
  return await prisma.reservasi.delete({
    where: {
      id: Number(id),
    },
  });
};

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};
