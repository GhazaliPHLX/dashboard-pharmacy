import { Request, Response } from 'express';
import prisma from '../config/database';
import { successResponse, errorResponse } from '../utils/response';
import { StatsResponse } from '../types/medicine.types';

export async function getStatistics(req: Request, res: Response) {
  try {
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [
      totalMedicines,
      totalStockResult,
      lowStockCount,
      monthlyInResult,
      monthlyOutResult
    ] = await Promise.all([
      // Total jenis obat
      prisma.medicine.count(),

      // Total stok
      prisma.medicine.aggregate({
        _sum: { stock: true }
      }),

      // Obat stok menipis (menggunakan raw query karena perbandingan field)
      prisma.$queryRaw<Array<{ count: bigint }>>`
        SELECT COUNT(*) as count
        FROM medicines
        WHERE stock < "min_stock"
      `,

      // Obat masuk bulan ini
      prisma.stockHistory.aggregate({
        where: {
          type: 'IN',
          createdAt: { gte: firstDayOfMonth }
        },
        _sum: { quantity: true }
      }),

      // Obat keluar bulan ini
      prisma.stockHistory.aggregate({
        where: {
          type: 'OUT',
          createdAt: { gte: firstDayOfMonth }
        },
        _sum: { quantity: true }
      })
    ]);

    const stats: StatsResponse = {
      totalMedicines,
      totalStock: totalStockResult._sum.stock || 0,
      lowStock: Number(lowStockCount[0].count) || 0,
      monthlyIn: monthlyInResult._sum.quantity || 0,
      monthlyOut: monthlyOutResult._sum.quantity || 0
    };

    return successResponse(res, stats, 'Berhasil mengambil statistik');
  } catch (error) {
    return errorResponse(res, 'Gagal mengambil statistik', 500, error);
  }
}