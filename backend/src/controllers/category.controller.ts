import { Request, Response } from 'express';
import prisma from '../config/database';
import { successResponse, errorResponse } from '../utils/response';

export async function getAllCategories(req: Request, res: Response) {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: 'asc' }
    });

    const categoryNames = categories.map((cat: { name: any; }) => cat.name);

    return successResponse(res, categoryNames, 'Berhasil mengambil kategori');
  } catch (error) {
    return errorResponse(res, 'Gagal mengambil kategori', 500, error);
  }
}

export async function createCategory(req: Request, res: Response) {
  try {
    const { name } = req.body;

    const category = await prisma.category.create({
      data: { name }
    });

    return successResponse(res, category, 'Berhasil menambahkan kategori', 201);
  } catch (error) {
    return errorResponse(res, 'Gagal menambahkan kategori', 500, error);
  }
}