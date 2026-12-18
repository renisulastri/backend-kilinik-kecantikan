
const prisma = require('../db');

// GET DAFTAR CUSTOMER
async function getAllCustomer() {
  return await prisma.customer.findMany({
    orderBy: {
      id: 'desc'
    }
  });
}

// POST TAMBAH CUSTOMER
async function createCustomer(data) {
  return await prisma.customer.create({
    data: {
      nama: data.nama,
      email: data.email || null,
      no_telepon: data.no_telepon,
      tanggal_lahir: data.tanggal_lahir
        ? new Date(data.tanggal_lahir)
        : null,
      alamat: data.alamat || null
    }
  });
}

// GET DETAIL CUSTOMER
async function getCustomerById(id) {
  return await prisma.customer.findUnique({
    where: {
      id: Number(id)
    }
  });
}

// PUT UBAH CUSTOMER
async function updateCustomer(id, data) {
  return await prisma.customer.update({
    where: {
      id: Number(id)
    },
    data: {
      nama: data.nama,
      email: data.email || null,
      no_telepon: data.no_telepon,
      tanggal_lahir: data.tanggal_lahir
        ? new Date(data.tanggal_lahir)
        : null,
      alamat: data.alamat || null
    }
  });
}

// DELETE CUSTOMER
async function deleteCustomer(id) {
  return await prisma.customer.delete({
    where: {
      id: Number(id)
    }
  });
}

module.exports = {
  getAllCustomer,
  createCustomer,
  getCustomerById,
  updateCustomer,
  deleteCustomer
};
// DELETE DATA CUSTOMER
async function deleteCustomer(id) {
  return await prisma.customer.delete({
    where: {
      id: Number(id)
    }
  });
}