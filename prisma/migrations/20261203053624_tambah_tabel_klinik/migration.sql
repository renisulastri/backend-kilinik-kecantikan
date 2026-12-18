-- CreateEnum
CREATE TYPE "StatusReservasi" AS ENUM ('MENUNGGU', 'DIKONFIRMASI', 'SELESAI', 'DIBATALKAN');

-- CreateEnum
CREATE TYPE "StatusPembayaran" AS ENUM ('BELUM_BAYAR', 'LUNAS', 'GAGAL');

-- CreateTable
CREATE TABLE "treatment" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "nama" VARCHAR(100) NOT NULL,
    "deskripsi" TEXT,
    "durasi_menit" INTEGER NOT NULL,
    "harga" DECIMAL(12,2) NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "treatment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "customer" (
    "id" SERIAL NOT NULL,
    "nama" VARCHAR(100) NOT NULL,
    "email" VARCHAR(150),
    "no_telepon" VARCHAR(20) NOT NULL,
    "alamat" TEXT,
    "tanggal_lahir" DATE,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "customer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "terapis" (
    "id" SERIAL NOT NULL,
    "nama" VARCHAR(100) NOT NULL,
    "keahlian" VARCHAR(100) NOT NULL,
    "no_telepon" VARCHAR(20) NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "terapis_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reservasi" (
    "id" SERIAL NOT NULL,
    "customer_id" INTEGER NOT NULL,
    "treatment_id" INTEGER NOT NULL,
    "terapis_id" INTEGER,
    "tanggal" DATE NOT NULL,
    "jam" VARCHAR(5) NOT NULL,
    "status" "StatusReservasi" NOT NULL DEFAULT 'MENUNGGU',
    "catatan" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reservasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pembayaran" (
    "id" SERIAL NOT NULL,
    "reservasi_id" INTEGER NOT NULL,
    "total_bayar" DECIMAL(12,2) NOT NULL,
    "metode_pembayaran" VARCHAR(50),
    "status_pembayaran" "StatusPembayaran" NOT NULL DEFAULT 'BELUM_BAYAR',
    "tanggal_pembayaran" TIMESTAMP(6),
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pembayaran_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "treatment_user_id_idx" ON "treatment"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "customer_email_key" ON "customer"("email");

-- CreateIndex
CREATE INDEX "reservasi_customer_id_idx" ON "reservasi"("customer_id");

-- CreateIndex
CREATE INDEX "reservasi_treatment_id_idx" ON "reservasi"("treatment_id");

-- CreateIndex
CREATE INDEX "reservasi_terapis_id_idx" ON "reservasi"("terapis_id");

-- CreateIndex
CREATE UNIQUE INDEX "pembayaran_reservasi_id_key" ON "pembayaran"("reservasi_id");

-- AddForeignKey
ALTER TABLE "treatment" ADD CONSTRAINT "treatment_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reservasi" ADD CONSTRAINT "reservasi_customer_id_fkey" FOREIGN KEY ("customer_id") REFERENCES "customer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reservasi" ADD CONSTRAINT "reservasi_treatment_id_fkey" FOREIGN KEY ("treatment_id") REFERENCES "treatment"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reservasi" ADD CONSTRAINT "reservasi_terapis_id_fkey" FOREIGN KEY ("terapis_id") REFERENCES "terapis"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pembayaran" ADD CONSTRAINT "pembayaran_reservasi_id_fkey" FOREIGN KEY ("reservasi_id") REFERENCES "reservasi"("id") ON DELETE CASCADE ON UPDATE CASCADE;
