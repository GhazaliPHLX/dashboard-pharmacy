import { Request, Response } from 'express';
import prisma from '../config/database';
import { successResponse, errorResponse } from '../utils/response';
import { CreateMedicineDTO, UpdateMedicineDTO } from '../types/medicine.types';

export async function getAllMedicines(req: Request, res: Response) {
  try {
    const medicines = await prisma.medicine.findMany({
      include: {
        category: {
          select: {
            id: true,
            name: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return successResponse(res, medicines, 'Berhasil mengambil data obat');
  } catch (error) {
    return errorResponse(res, 'Gagal mengambil data obat', 500, error);
  }
}

export async function getMedicineById(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const medicine = await prisma.medicine.findUnique({
      where: { id },
      include: {
        category: true
      }
    });

    if (!medicine) {
      return errorResponse(res, 'Obat tidak ditemukan', 404);
    }

    return successResponse(res, medicine, 'Berhasil mengambil detail obat');
  } catch (error) {
    return errorResponse(res, 'Gagal mengambil detail obat', 500, error);
  }
}

export async function createMedicine(req: Request, res: Response) {
  try {
    const data: CreateMedicineDTO = req.body;

    // Validasi categoryId
    const categoryExists = await prisma.category.findUnique({
      where: { id: data.categoryId }
    });

    if (!categoryExists) {
      return errorResponse(res, 'Kategori tidak ditemukan', 404);
    }

    const medicine = await prisma.medicine.create({
      data: {
        code: data.code,
        name: data.name,
        categoryId: data.categoryId,
        stock: data.stock,
        minStock: data.minStock,
        unit: data.unit,
        price: data.price,
        expiryDate: new Date(data.expiryDate),
        manufacturer: data.manufacturer,
        description: data.description
      },
      include: {
        category: true
      }
    });

    // Buat stock history untuk stok awal
    if (req.user?.userId) {
      await prisma.stockHistory.create({
        data: {
          medicineId: medicine.id,
          type: 'IN',
          quantity: data.stock,
          notes: 'Stok awal',
          userId: req.user.userId
        }
      });
    }

    return successResponse(res, medicine, 'Berhasil menambahkan obat', 201);
  } catch (error) {
    return errorResponse(res, 'Gagal menambahkan obat', 500, error);
  }
}

export async function updateMedicine(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const data: UpdateMedicineDTO = req.body;

    // Validasi categoryId jika ada
    if (data.categoryId) {
      const categoryExists = await prisma.category.findUnique({
        where: { id: data.categoryId }
      });

      if (!categoryExists) {
        return errorResponse(res, 'Kategori tidak ditemukan', 404);
      }
    }

    // Get old stock untuk tracking
    const oldMedicine = await prisma.medicine.findUnique({
      where: { id }
    });

    const updateData: any = { ...data };
    if (data.expiryDate) {
      updateData.expiryDate = new Date(data.expiryDate);
    }

    const medicine = await prisma.medicine.update({
      where: { id },
      data: updateData,
      include: {
        category: true
      }
    });

    // Track stock change
    if (data.stock !== undefined && oldMedicine && data.stock !== oldMedicine.stock) {
      const diff = data.stock - oldMedicine.stock;
      await prisma.stockHistory.create({
        data: {
          medicineId: id,
          type: diff > 0 ? 'IN' : 'OUT',
          quantity: Math.abs(diff),
          notes: 'Update manual stok',
          userId: req.user?.userId
        }
      });
    }

    return successResponse(res, medicine, 'Berhasil mengupdate obat');
  } catch (error) {
    return errorResponse(res, 'Gagal mengupdate obat', 500, error);
  }
}

export async function deleteMedicine(req: Request, res: Response) {
  try {
    const { id } = req.params;

    await prisma.medicine.delete({
      where: { id }
    });

    return successResponse(res, null, 'Berhasil menghapus obat');
  } catch (error) {
    return errorResponse(res, 'Gagal menghapus obat', 500, error);
  }
}

export async function getLowStockMedicines(req: Request, res: Response) {
  try {
    const medicines = await prisma.$queryRaw`
      SELECT id, name, stock, "min_stock" as "minStock"
      FROM medicines
      WHERE stock < "min_stock"
      ORDER BY stock ASC
    `;

    return successResponse(res, medicines, 'Berhasil mengambil data stok menipis');
  } catch (error) {
    return errorResponse(res, 'Gagal mengambil data stok menipis', 500, error);
  }
}

export async function exportMedicines(req: Request, res: Response) {
  try {
    const medicines = await prisma.medicine.findMany({
      include: {
        category: true
      },
      orderBy: { createdAt: 'desc' }
    });

    // TODO: Implement CSV/Excel export
    return successResponse(res, medicines, 'Data siap untuk export');
  } catch (error) {
    return errorResponse(res, 'Gagal export data', 500, error);
  }
}
