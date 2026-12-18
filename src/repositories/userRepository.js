
const prisma = require('../db');

// MENCARI USER BERDASARKAN EMAIL
async function findByEmail(email) {
  return prisma.user.findUnique({
    where: { email }
  });
}

// MENCARI USER BERDASARKAN ID
async function findById(id) {
  return prisma.user.findUnique({
    where: { id: Number(id) },
    select: {
      id: true,
      nama: true,
      email: true,
      created_at: true
    }
  });
}

// MENCARI USER BESERTA PASSWORD
async function findByIdWithPassword(id) {
  return prisma.user.findUnique({
    where: { id: Number(id) }
  });
}

// MEMBUAT USER BARU
async function create(data) {
  return prisma.user.create({
    data
  });
}

// UPDATE PROFILE
async function updateProfile(id, nama, email) {
  return prisma.user.update({
    where: { id: Number(id) },
    data: {
      nama,
      email
    },
    select: {
      id: true,
      nama: true,
      email: true,
      created_at: true
    }
  });
}

// UPDATE PASSWORD
async function updatePassword(id, password) {
  return prisma.user.update({
    where: { id: Number(id) },
    data: {
      password
    }
  });
}

// HAPUS AKUN
async function deleteById(id) {
  return prisma.user.delete({
    where: { id: Number(id) }
  });
}

module.exports = {
  findByEmail,
  findById,
  findByIdWithPassword,
  create,
  updateProfile,
  updatePassword,
  deleteById
};
