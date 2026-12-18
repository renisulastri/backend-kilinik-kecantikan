
const prisma = require('../db');

// Menampilkan semua data terapis
const findAll = async () => {
  return await prisma.terapis.findMany({
    orderBy: {
      id: 'desc',
    },
  });
};

// Mencari terapis berdasarkan ID
const findById = async (id) => {
  return await prisma.terapis.findUnique({
    where: {
      id: Number(id),
    },
  });
};

// Menambahkan terapis
const create = async (data) => {
  return await prisma.terapis.create({
    data,
  });
};

// Mengubah data terapis
const update = async (id, data) => {
  return await prisma.terapis.update({
    where: {
      id: Number(id),
    },
    data,
  });
};

// Menghapus terapis
const remove = async (id) => {
  return await prisma.terapis.delete({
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
