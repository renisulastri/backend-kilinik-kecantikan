
const prisma = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// REGISTER
async function register(data) {
  const { nama, email, password } = data;

  if (!nama || !email || !password || password.length < 6) {
    throw new Error('Nama, email, dan password minimal 6 karakter wajib diisi');
  }

  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    throw new Error('Email sudah terdaftar');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      nama,
      email,
      password: hashedPassword
    },
    select: {
      id: true,
      nama: true,
      email: true,
      created_at: true
    }
  });

  return user;
}

// LOGIN
async function login(data) {
  const { email, password } = data;

  if (!email || !password) {
    throw new Error('Email dan password wajib diisi');
  }

  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    throw new Error('Email atau password salah');
  }

  const passwordMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!passwordMatch) {
    throw new Error('Email atau password salah');
  }

  const token = jwt.sign(
    { sub: user.id },
    process.env.JWT_SECRET,
    {
      expiresIn: '1d',
      algorithm: 'HS256'
    }
  );

  return {
    user: {
      id: user.id,
      nama: user.nama,
      email: user.email
    },
    token
  };
}

// LOGOUT
async function logout() {
  return {
    message: 'Logout berhasil'
  };
}

// VERIFY TOKEN
async function verifyToken(token) {
  return jwt.verify(
    token,
    process.env.JWT_SECRET,
    { algorithms: ['HS256'] }
  );
}

// GET CURRENT USER
async function getCurrentUser(id) {
  const user = await prisma.user.findUnique({
    where: {
      id: Number(id)
    },
    select: {
      id: true,
      nama: true,
      email: true,
      created_at: true
    }
  });

  if (!user) {
    throw new Error('User tidak ditemukan');
  }

  return user;
}

module.exports = {
  register,
  login,
  logout,
  verifyToken,
  getCurrentUser
};
