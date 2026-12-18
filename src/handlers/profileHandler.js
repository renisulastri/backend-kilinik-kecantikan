
const profileService = require('../services/profileService');

async function getProfile(req, res, next) {
  try {
    const profile = await profileService.getProfile(req.userId);
    res.json({
      message: 'Berhasil mengambil profil',
      data: profile
    });
  } catch (error) {
    next(error);
  }
}

async function updateProfile(req, res, next) {
  try {
    const { nama, email } = req.body || {};

    const profile = await profileService.updateProfile(
      req.userId,
      { nama, email }
    );

    res.json({
      message: 'Profil berhasil diperbarui',
      data: profile
    });
  } catch (error) {
    next(error);
  }
}

async function updatePassword(req, res, next) {
  try {
    const { password_lama, password_baru } = req.body || {};

    const result = await profileService.updatePassword(
      req.userId,
      password_lama,
      password_baru
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getProfile,
  updateProfile,
  updatePassword
};
