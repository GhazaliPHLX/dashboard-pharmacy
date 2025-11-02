import { Request, Response } from 'express';
import prisma from '../config/database';
import { successResponse, errorResponse } from '../utils/response';
import { CreateTransactionDTO } from '../types/medicine.types';

export async function createTransaction(req: Request, res: Response) {
  try {
    const { items, paymentMethod, notes }: CreateTransactionDTO = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      return errorResponse(res, 'User tidak ditemukan', 401);
    }

    if (!items || items.length === 0) {
      return errorResponse(res, 'Item transaksi tidak boleh kosong', 400);
    }

    // Generate transaction code
    const transactionCode = `TRX-${Date.now()}`;

    // Validasi stok dan hitung total
    let totalAmount = 0;
    const transactionItems: any[] = [];

    for (const item of items) {
      const medicine = await prisma.medicine.findUnique({
        where: { id: item.medicineId }
      });

      if (!medicine) {
        return errorResponse(res, `Obat dengan ID ${item.medicineId} tidak ditemukan`, 404);
      }

      if (medicine.stock < item.quantity) {
        return errorResponse(
          res,
          `Stok ${medicine.name} tidak mencukupi. Tersedia: ${medicine.stock}, Diminta: ${item.quantity}`,
          400
        );
      }

      const subtotal = medicine.price * item.quantity;
      totalAmount += subtotal;

      transactionItems.push({
        medicineId: item.medicineId,
        quantity: item.quantity,
        price: medicine.price,
        subtotal
      });
    }

    // Buat transaksi dengan Prisma transaction
    const result = await prisma.$transaction(async (tx: { transaction: { create: (arg0: { data: { transactionCode: string; totalAmount: number; paymentMethod: string | undefined; notes: string | undefined; userId: string; items: { create: any[]; }; }; include: { items: { include: { medicine: { include: { category: boolean; }; }; }; }; user: { select: { id: boolean; username: boolean; fullName: boolean; }; }; }; }) => any; }; medicine: { update: (arg0: { where: { id: string; }; data: { stock: { decrement: number; }; }; }) => any; }; stockHistory: { create: (arg0: { data: { medicineId: string; type: string; quantity: number; notes: string; userId: string; }; }) => any; }; }) => {
      // 1. Buat transaksi
      const transaction = await tx.transaction.create({
        data: {
          transactionCode,
          totalAmount,
          paymentMethod,
          notes,
          userId,
          items: {
            create: transactionItems
          }
        },
        include: {
          items: {
            include: {
              medicine: {
                include: {
                  category: true
                }
              }
            }
          },
          user: {
            select: {
              id: true,
              username: true,
              fullName: true
            }
          }
        }
      });

      // 2. Update stok obat & buat history
      for (const item of items) {
        // Update stok
        await tx.medicine.update({
          where: { id: item.medicineId },
          data: {
            stock: {
              decrement: item.quantity
            }
          }
        });

        // Buat stock history
        await tx.stockHistory.create({
          data: {
            medicineId: item.medicineId,
            type: 'OUT',
            quantity: item.quantity,
            notes: `Transaksi: ${transactionCode}`,
            userId
          }
        });
      }

      return transaction;
    });

    return successResponse(res, result, 'Transaksi berhasil dibuat', 201);
  } catch (error) {
    return errorResponse(res, 'Gagal membuat transaksi', 500, error);
  }
}

export async function getTransactions(req: Request, res: Response) {
  try {
    const transactions = await prisma.transaction.findMany({
      include: {
        items: {
          include: {
            medicine: {
              select: {
                name: true,
                unit: true,
                category: {
                  select: {
                    name: true
                  }
                }
              }
            }
          }
        },
        user: {
          select: {
            username: true,
            fullName: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return successResponse(res, transactions, 'Berhasil mengambil data transaksi');
  } catch (error) {
    return errorResponse(res, 'Gagal mengambil data transaksi', 500, error);
  }
}

export async function getTransactionById(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const transaction = await prisma.transaction.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            medicine: {
              include: {
                category: true
              }
            }
          }
        },
        user: {
          select: {
            id: true,
            username: true,
            fullName: true,
            role: true
          }
        }
      }
    });

    if (!transaction) {
      return errorResponse(res, 'Transaksi tidak ditemukan', 404);
    }

    return successResponse(res, transaction, 'Berhasil mengambil detail transaksi');
  } catch (error) {
    return errorResponse(res, 'Gagal mengambil detail transaksi', 500, error);
  }
}