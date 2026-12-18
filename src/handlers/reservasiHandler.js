
const service = require('../services/reservasiService');

const getAll = async (req, res, next) => {
  try {
    const data = await service.getAll();
    res.status(200).json({
      success: true,
      message: 'Data reservasi berhasil ditampilkan',
      data,
    });
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const data = await service.getById(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Detail reservasi berhasil ditampilkan',
      data,
    });
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
  try {
    const data = await service.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Reservasi berhasil ditambahkan',
      data,
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const data = await service.update(req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: 'Reservasi berhasil diperbarui',
      data,
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    await service.remove(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Reservasi berhasil dihapus',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
