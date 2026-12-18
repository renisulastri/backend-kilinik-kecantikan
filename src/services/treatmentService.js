
const prisma = require('../db');

// CREATE: Menambahkan treatment
async function createTreatment(userId, data) {
  return prisma.treatment.create({
    data: {
      user_id: Number(userId),
      nama: data.nama,
      deskripsi: data.deskripsi || null,
      durasi_menit: Number(data.durasi_menit),
      harga: Number(data.harga)
    }
  });
}

// READ: Menampilkan semua treatment
async function getAllTreatment(userId) {
  return prisma.treatment.findMany({
    where: {
      user_id: Number(userId)
    },
    orderBy: {
      id: 'desc'
    }
  });
}

// READ: Melihat detail treatment
async function getTreatmentById(userId, id) {
  return prisma.treatment.findFirst({
    where: {
      id: Number(id),
      user_id: Number(userId)
    }
  });
}

// UPDATE: Mengubah treatment
async function updateTreatment(userId, id, data) {
  return prisma.treatment.updateMany({
    where: {
      id: Number(id),
      user_id: Number(userId)
    },
    data: {
      nama: data.nama,
      deskripsi: data.deskripsi || null,
      durasi_menit: Number(data.durasi_menit),
      harga: Number(data.harga)
    }
  });
}

// DELETE: Menghapus treatment
async function deleteTreatment(userId, id) {
  return prisma.treatment.deleteMany({
    where: {
      id: Number(id),
      user_id: Number(userId)
    }
  });
}

module.exports = {
  createTreatment,
  getAllTreatment,
  getTreatmentById,
  updateTreatment,
  deleteTreatment
};
