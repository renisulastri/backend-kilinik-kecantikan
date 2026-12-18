
const prisma = require('../db');
const bcrypt = require('bcrypt');

async function getProfile(userId) {
  const user = await prisma.user.findUnique({
    where: { id: Number(userId) },
    select: {
      id: true,
      nama: true,
      email: true,
      created_at: true
    }
  });

  if (!user) throw new Error('User tidak ditemukan');

  return user;
}

async function updateProfile(userId, data) {
  const { nama, email } = data;

  if (!nama || !email) {
    throw new Error('Nama dan email wajib diisi');
  }

  const existingUser = await prisma.user.findFirst({
    where: {
      email,
      NOT: { id: Number(userId) }
    }
  });

  if (existingUser) {
    throw new Error('Email sudah digunakan');
  }

  return prisma.user.update({
    where: { id: Number(userId) },
    data: { nama, email },
    select: {
      id: true,
      nama: true,
      email: true,
      created_at: true
    }
  });
}

async function updatePassword(userId, passwordLama, passwordBaru) {
  if (!passwordLama || !passwordBaru) {
    throw new Error('Password lama dan password baru wajib diisi');
  }

  if (passwordBaru.length < 6) {
    throw new Error('Password baru minimal 6 karakter');
  }

  const user = await prisma.user.findUnique({
    where: { id: Number(userId) }
  });

  if (!user) throw new Error('User tidak ditemukan');

  const cocok = await bcrypt.compare(passwordLama, user.password);

  if (!cocok) throw new Error('Password lama salah');

  const hash = await bcrypt.hash(passwordBaru, 10);

  await prisma.user.update({
    where: { id: Number(userId) },
    data: { password: hash }
  });

  return {
    message: 'Password berhasil diperbarui'
  };
}

module.exports = {
  getProfile,
  updateProfile,
  updatePassword
};
