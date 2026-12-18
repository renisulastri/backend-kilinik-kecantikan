
const customerService = require('../services/customerService');

// VALIDASI ID
function validasiId(id) {
  return Number.isInteger(Number(id)) && Number(id) > 0;
}

// GET DAFTAR CUSTOMER
async function getAllCustomer(req, res, next) {
  try {
    const data = await customerService.getAllCustomer();

    res.status(200).json({
      success: true,
      message: 'Daftar customer berhasil ditampilkan',
      data
    });
  } catch (error) {
    next(error);
  }
}

// POST TAMBAH CUSTOMER
async function createCustomer(req, res, next) {
  try {
    const {
      nama,
      email,
      no_telepon,
      tanggal_lahir,
      alamat
    } = req.body;

    if (!nama || !no_telepon) {
      return res.status(400).json({
        success: false,
        message: 'Nama dan nomor telepon wajib diisi'
      });
    }

    const data = await customerService.createCustomer({
      nama,
      email,
      no_telepon,
      tanggal_lahir,
      alamat
    });

    res.status(201).json({
      success: true,
      message: 'Customer berhasil ditambahkan',
      data
    });
  } catch (error) {
    next(error);
  }
}

// GET DETAIL CUSTOMER
async function getCustomerById(req, res, next) {
  try {
    const { id } = req.params;

    if (!validasiId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID customer tidak valid'
      });
    }

    const data = await customerService.getCustomerById(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Customer tidak ditemukan'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Detail customer berhasil ditampilkan',
      data
    });
  } catch (error) {
    next(error);
  }
}

// PUT UBAH DATA CUSTOMER
async function updateCustomer(req, res, next) {
  try {
    const { id } = req.params;

    if (!validasiId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID customer tidak valid'
      });
    }

    const {
      nama,
      email,
      no_telepon,
      tanggal_lahir,
      alamat
    } = req.body;

    if (!nama || !no_telepon) {
      return res.status(400).json({
        success: false,
        message: 'Nama dan nomor telepon wajib diisi'
      });
    }

    const data = await customerService.updateCustomer(id, {
      nama,
      email,
      no_telepon,
      tanggal_lahir,
      alamat
    });

    res.status(200).json({
      success: true,
      message: 'Data customer berhasil diubah',
      data
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: 'Customer tidak ditemukan'
      });
    }

    next(error);
  }
}

// DELETE CUSTOMER
async function deleteCustomer(req, res, next) {
  try {
    const { id } = req.params;

    if (!validasiId(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID customer tidak valid'
      });
    }

    await customerService.deleteCustomer(id);

    res.status(200).json({
      success: true,
      message: 'Customer berhasil dihapus'
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: 'Customer tidak ditemukan'
      });
    }

    next(error);
  }
}

module.exports = {
  getAllCustomer,
  createCustomer,
  getCustomerById,
  updateCustomer,
  deleteCustomer
};
// DELETE DATA CUSTOMER
async function deleteCustomer(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID customer tidak valid'
      });
    }

    await customerService.deleteCustomer(id);

    res.status(200).json({
      success: true,
      message: 'Data customer berhasil dihapus'
    });

  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: 'Customer tidak ditemukan'
      });
    }

    next(error);
  }
}