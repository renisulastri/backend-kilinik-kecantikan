
const bcrypt = require('bcrypt');
const userRepository = require('../repositories/userRepository');

// GET PROFILE
async function getProfile(req, res) {
  try {
    const user = await userRepository.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: 'User tidak ditemukan'
      });
    }

    return res.status(200).json({
      message: 'Berhasil mengambil data profil',
      data: user
    });
  } catch (error) {
    console.error('Get profile error:', error);

    return res.status(500).json({
      message: 'Gagal mengambil profil',
      error: error.message
    });
  }
}

// UPDATE PROFILE
async function updateProfile(req, res) {
  try {
    const { nama, email } = req.body;

    if (!nama || !email) {
      return res.status(400).json({
        message: 'Nama dan email wajib diisi'
      });
    }

    const user = await userRepository.updateProfile(
      req.userId,
      { nama, email }
    );

    return res.status(200).json({
      message: 'Profil berhasil diperbarui',
      data: user
    });
  } catch (error) {
    console.error('Update profile error:', error);

    if (error.code === 'P2002') {
      return res.status(409).json({
        message: 'Email sudah digunakan'
      });
    }

    return res.status(500).json({
      message: 'Gagal memperbarui profil',
      error: error.message
    });
  }
}

// UPDATE PASSWORD
async function updatePassword(req, res) {
  try {
    const { passwordLama, passwordBaru } = req.body;

    if (!passwordLama || !passwordBaru) {
      return res.status(400).json({
        message: 'Password lama dan password baru wajib diisi'
      });
    }

    if (passwordBaru.length < 6) {
      return res.status(400).json({
        message: 'Password baru minimal 6 karakter'
      });
    }

    const user = await userRepository.findByIdWithPassword(
      req.userId
    );

    // PENGECEKAN DATA USER DAN PASSWORD
    console.log('User ID:', req.userId);
    console.log('User ditemukan:', !!user);
    console.log('Hash password tersedia:', !!user?.password);

    if (!user || !user.password) {
      return res.status(404).json({
        message: 'User atau password tidak ditemukan'
      });
    }

    const passwordCocok = await bcrypt.compare(
      passwordLama,
      user.password
    );

    if (!passwordCocok) {
      return res.status(400).json({
        message: 'Password lama tidak sesuai'
      });
    }

    const passwordHash = await bcrypt.hash(passwordBaru, 10);

    await userRepository.updatePassword(
      req.userId,
      passwordHash
    );

    return res.status(200).json({
      message: 'Password berhasil diperbarui'
    });
  } catch (error) {
    console.error('Update password error:', error);

    return res.status(500).json({
      message: 'Gagal memperbarui password',
      error: error.message
    });
  }
}

module.exports = {
  getProfile,
  updateProfile,
  updatePassword
};

