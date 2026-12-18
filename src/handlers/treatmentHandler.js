
const treatmentService = require('../services/treatmentService');

// VALIDASI DATA
function validasiTreatment(data) {
  const { nama, durasi_menit, harga } = data;

  return (
    typeof nama === 'string' &&
    nama.trim() !== '' &&
    durasi_menit !== undefined &&
    harga !== undefined &&
    Number.isFinite(Number(durasi_menit)) &&
    Number(durasi_menit) > 0 &&
    Number.isFinite(Number(harga)) &&
    Number(harga) >= 0
  );
}

// CREATE: MENAMBAHKAN TREATMENT
async function createTreatment(req, res, next) {
  try {
    const dataInput = req.body || {};

    if (!validasiTreatment(dataInput)) {
      return res.status(400).json({
        success: false,
        message: 'Nama, durasi, dan harga wajib diisi dengan benar'
      });
    }

    const data = await treatmentService.createTreatment(
      req.userId,
      dataInput
    );

    return res.status(201).json({
      success: true,
      message: 'Treatment berhasil ditambahkan',
      data
    });
  } catch (error) {
    next(error);
  }
}

// READ: MENAMPILKAN SEMUA TREATMENT
async function getAllTreatment(req, res, next) {
  try {
    const data = await treatmentService.getAllTreatment(req.userId);

    return res.status(200).json({
      success: true,
      message: 'Daftar treatment berhasil ditampilkan',
      data
    });
  } catch (error) {
    next(error);
  }
}

// READ: MELIHAT DETAIL TREATMENT
async function getTreatmentById(req, res, next) {
  try {
    const data = await treatmentService.getTreatmentById(
      req.userId,
      req.params.id
    );

    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Treatment tidak ditemukan'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Detail treatment berhasil ditampilkan',
      data
    });
  } catch (error) {
    next(error);
  }
}

// UPDATE: MENGUBAH TREATMENT
async function updateTreatment(req, res, next) {
  try {
    const dataInput = req.body || {};

    if (!validasiTreatment(dataInput)) {
      return res.status(400).json({
        success: false,
        message: 'Nama, durasi, dan harga wajib diisi dengan benar'
      });
    }

    const result = await treatmentService.updateTreatment(
      req.userId,
      req.params.id,
      dataInput
    );

    if (result.count === 0) {
      return res.status(404).json({
        success: false,
        message: 'Treatment tidak ditemukan'
      });
    }

    const data = await treatmentService.getTreatmentById(
      req.userId,
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: 'Treatment berhasil diubah',
      data
    });
  } catch (error) {
    next(error);
  }
}

// DELETE: MENGHAPUS TREATMENT
async function deleteTreatment(req, res, next) {
  try {
    const result = await treatmentService.deleteTreatment(
      req.userId,
      req.params.id
    );

    if (result.count === 0) {
      return res.status(404).json({
        success: false,
        message: 'Treatment tidak ditemukan'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Treatment berhasil dihapus'
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createTreatment,
  getAllTreatment,
  getTreatmentById,
  updateTreatment,
  deleteTreatment
};
