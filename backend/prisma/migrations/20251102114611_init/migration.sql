-- CreateTable
CREATE TABLE "Obat" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "stok" INTEGER NOT NULL,
    "harga" INTEGER NOT NULL,

    CONSTRAINT "Obat_pkey" PRIMARY KEY ("id")
);
