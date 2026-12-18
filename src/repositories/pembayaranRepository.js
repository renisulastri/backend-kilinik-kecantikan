
const prisma = require('../db');

// Relasi data pembayaran
const includeData = {
  reservasi: {
    include: {
      customer: true,
      treatment: true,
      terapis: true,
    },
  },
};

// Menampilkan semua pembayaran
const findAll = async () => {
  return await prisma.pembayaran.findMany({
    include: includeData,
    orderBy: {
      id: 'desc',
    },
  });
};

// Mencari pembayaran berdasarkan ID
const findById = async (id) => {
  return await prisma.pembayaran.findUnique({
    where: {
      id: Number(id),
    },
    include: includeData,
  });
};

// Menambahkan pembayaran
const create = async (data) => {
  return await prisma.pembayaran.create({
    data,
    include: includeData,
  });
};

// Mengubah pembayaran
const update = async (id, data) => {
  return await prisma.pembayaran.update({
    where: {
      id: Number(id),
    },
    data,
    include: includeData,
  });
};

// Menghapus pembayaran
const remove = async (id) => {
  return await prisma.pembayaran.delete({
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
