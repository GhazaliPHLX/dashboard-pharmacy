import { Request, Response } from 'express';
import prisma from '../config/database';
import { successResponse, errorResponse } from '../utils/response';
import { CreateMedicineDTO, UpdateMedicineDTO } from '../types/medicine.types';

export async function getAllMedicines(req: Request, res: Response) {
  try {
    const medicines = await prisma.medicine.findMany({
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
      where: { id }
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

    const medicine = await prisma.medicine.create({
      data: {
        ...data,
        expiryDate: new Date(data.expiryDate)
      }
    });

    return successResponse(res, medicine, 'Berhasil menambahkan obat', 201);
  } catch (error) {
    return errorResponse(res, 'Gagal menambahkan obat', 500, error);
  }
}

export async function updateMedicine(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const data: UpdateMedicineDTO = req.body;

    const updateData: any = { ...data };
    if (data.expiryDate) {
      updateData.expiryDate = new Date(data.expiryDate);
    }

    const medicine = await prisma.medicine.update({
      where: { id },
      data: updateData
    });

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
    const medicines = await prisma.medicine.findMany({
      where: {
        stock: {
          lt: prisma.medicine.fields.minStock
        }
      },
      select: {
        id: true,
        name: true,
        stock: true,
        minStock: true
      },
      orderBy: { stock: 'asc' }
    });

    return successResponse(res, medicines, 'Berhasil mengambil data stok menipis');
  } catch (error) {
    return errorResponse(res, 'Gagal mengambil data stok menipis', 500, error);
  }
}

export async function exportMedicines(req: Request, res: Response) {
  try {
    const medicines = await prisma.medicine.findMany({
      orderBy: { createdAt: 'desc' }
    });

    // TODO: Implement CSV/Excel export logic
    // Bisa pakai library seperti 'csv-writer' atau 'exceljs'
    
    return successResponse(res, medicines, 'Data siap untuk export');
  } catch (error) {
    return errorResponse(res, 'Gagal export data', 500, error);
  }
}