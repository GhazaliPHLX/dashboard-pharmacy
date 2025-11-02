import { Request, Response } from 'express';
import prisma from '../config/database';
import { successResponse, errorResponse } from '../utils/response';

export async function getAllCategories(req: Request, res: Response) {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: 'asc' }
    });

    return successResponse(res, categories, 'Berhasil mengambil kategori');
  } catch (error) {
    return errorResponse(res, 'Gagal mengambil kategori', 500, error);
  }
}

export async function createCategory(req: Request, res: Response) {
  try {
    const { name } = req.body;

    if (!name) {
      return errorResponse(res, 'Nama kategori harus diisi', 400);
    }

    const category = await prisma.category.create({
      data: { name }
    });

    return successResponse(res, category, 'Berhasil menambahkan kategori', 201);
  } catch (error) {
    return errorResponse(res, 'Gagal menambahkan kategori', 500, error);
  }
}

export async function deleteCategory(req: Request, res: Response) {
  try {
    const { id } = req.params;

    // Cek apakah ada obat yang menggunakan kategori ini
    const medicineCount = await prisma.medicine.count({
      where: { categoryId: id }
    });

    if (medicineCount > 0) {
      return errorResponse(
        res,
        `Kategori tidak dapat dihapus karena masih digunakan oleh ${medicineCount} obat`,
        400
      );
    }

    await prisma.category.delete({
      where: { id }
    });

    return successResponse(res, null, 'Berhasil menghapus kategori');
  } catch (error) {
    return errorResponse(res, 'Gagal menghapus kategori', 500, error);
  }
}