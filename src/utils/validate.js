const { InvalidInputError } = require('../errors');

const MAKS_INT = 2147483647; // batas kolom Int di PostgreSQL
const POLA_TANGGAL = /^\d{4}-\d{2}-\d{2}$/;

function gagal(pesan) {
  throw new InvalidInputError(pesan);
}

// Satu pemeriksa untuk tiap tipe kolom. Mengembalikan nilai yang siap disimpan.
const pemeriksa = {
  teks(nama, nilai, aturan) {
    if (typeof nilai !== 'string' || nilai.trim() === '') gagal(`${nama} harus berupa teks`);
    const hasil = nilai.trim();
    if (aturan.max && hasil.length > aturan.max) gagal(`${nama} maksimal ${aturan.max} karakter`);
    return hasil;
  },
  bulat(nama, nilai, aturan) {
    const min = aturan.min ?? 0;
    const max = aturan.max ?? MAKS_INT;
    if (!Number.isInteger(nilai) || nilai < min || nilai > max || nilai > MAKS_INT) {
      gagal(`${nama} harus bilangan bulat antara ${min} dan ${max}`);
    }
    return nilai;
  },
  angka(nama, nilai, aturan) {
    if (typeof nilai !== 'number' || !Number.isFinite(nilai)) {
      gagal(`${nama} harus berupa angka yang valid`);
    }
    if (aturan.min !== undefined && nilai < aturan.min) {
      gagal(`${nama} minimal ${aturan.min}`);
    }
    if (aturan.max !== undefined && nilai > aturan.max) {
      gagal(`${nama} maksimal ${aturan.max}`);
    }
    return nilai;
  },
  boolean(nama, nilai) {
    if (typeof nilai !== 'boolean') gagal(`${nama} harus true atau false`);
    return nilai;
  },
  tanggal(nama, nilai) {
    const pesan = `${nama} harus tanggal berformat YYYY-MM-DD`;
    if (typeof nilai !== 'string' || !POLA_TANGGAL.test(nilai)) gagal(pesan);
    const tanggal = new Date(`${nilai}T00:00:00Z`);
    // tanggal mustahil seperti 2026-02-30 bergeser atau tidak valid
    if (Number.isNaN(tanggal.getTime()) || tanggal.toISOString().slice(0, 10) !== nilai) gagal(pesan);
    return tanggal;
  },
  pilihan(nama, nilai, aturan) {
    if (!aturan.opsi.includes(nilai)) gagal(`${nama} harus salah satu dari: ${aturan.opsi.join(', ')}`);
    return nilai;
  },
};

// validate memeriksa body sesuai aturan, lalu mengembalikan HANYA kolom yang
// terdaftar. Kolom lain yang dikirim klien (misalnya user_id) otomatis dibuang.
function validate(body, aturan) {
  const hasil = {};
  for (const [nama, a] of Object.entries(aturan)) {
    const nilai = body ? body[nama] : undefined;
    if (nilai === undefined || nilai === null || nilai === '') {
      if (a.wajib) gagal(`${nama} wajib diisi`);
      if (a.default !== undefined) {
        hasil[nama] = a.default;
      } else {
        hasil[nama] = a.tipe === 'boolean' ? false : null;
      }
    } else {
      hasil[nama] = pemeriksa[a.tipe](nama, nilai, a);
    }
  }
  return hasil;
}

// parseId mengubah :id dari URL menjadi angka yang aman.
function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1 || id > MAKS_INT) gagal('id tidak valid');
  return id;
}

// Aturan validasi yang disesuaikan dengan model di schema.prisma
const aturanSchema = {
  user: {
    nama: { tipe: 'teks', max: 100, wajib: true },
    email: { tipe: 'teks', max: 150, wajib: true },
    password: { tipe: 'teks', max: 255, wajib: true },
    profile_image: { tipe: 'teks', wajib: false },
  },
  mood: {
    emotion: { tipe: 'teks', max: 50, wajib: true },
    emoji: { tipe: 'teks', max: 20, wajib: true },
    description: { tipe: 'teks', wajib: false },
  },
  moodEntry: {
    mood_id: { tipe: 'bulat', min: 1, wajib: true },
    notes: { tipe: 'teks', wajib: false },
    date: { tipe: 'tanggal', wajib: true },
  },
  selfCareActivity: {
    activity_title: { tipe: 'teks', max: 150, wajib: true },
    description: { tipe: 'teks', wajib: false },
    category: { tipe: 'teks', max: 50, wajib: true },
    duration: { tipe: 'bulat', min: 1, wajib: true },
    image: { tipe: 'teks', wajib: false },
  },
  selfCareHistory: {
    activity_id: { tipe: 'bulat', min: 1, wajib: true },
    status: {
      tipe: 'pilihan',
      opsi: ['completed', 'in_progress', 'skipped'],
      wajib: false,
      default: 'completed',
    },
  },
  article: {
    title: { tipe: 'teks', max: 200, wajib: true },
    content: { tipe: 'teks', wajib: true },
    category: { tipe: 'teks', max: 100, wajib: true },
    image: { tipe: 'teks', wajib: false },
  },
};

module.exports = { validate, parseId, aturanSchema };