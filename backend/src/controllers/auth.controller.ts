import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import prisma from '../config/database';
import { successResponse, errorResponse } from '../utils/response';
import { generateToken } from '../utils/jwt';
import { LoginDTO, RegisterDTO, AuthResponse } from '../types/auth.types';

export async function login(req: Request, res: Response) {
  try {
    const { username, password }: LoginDTO = req.body;

    if (!username || !password) {
      return errorResponse(res, 'Username dan password harus diisi', 400);
    }

    const user = await prisma.user.findUnique({
      where: { username }
    });

    if (!user) {
      return errorResponse(res, 'Username atau password salah', 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return errorResponse(res, 'Username atau password salah', 401);
    }

    const token = generateToken({
      userId: user.id,
      username: user.username,
      role: user.role
    });

    const response: AuthResponse = {
      user: {
        id: user.id,
        username: user.username,
        fullName: user.fullName,
        role: user.role
      },
      token
    };

    return successResponse(res, response, 'Login berhasil');
  } catch (error) {
    return errorResponse(res, 'Login gagal', 500, error);
  }
}

export async function register(req: Request, res: Response) {
  try {
    const { username, password, fullName, role }: RegisterDTO = req.body;

    if (!username || !password || !fullName) {
      return errorResponse(res, 'Username, password, dan nama lengkap harus diisi', 400);
    }

    const existingUser = await prisma.user.findUnique({
      where: { username }
    });

    if (existingUser) {
      return errorResponse(res, 'Username sudah digunakan', 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPassword,
        fullName,
        role: role || 'staff'
      }
    });

    const token = generateToken({
      userId: user.id,
      username: user.username,
      role: user.role
    });

    const response: AuthResponse = {
      user: {
        id: user.id,
        username: user.username,
        fullName: user.fullName,
        role: user.role
      },
      token
    };

    return successResponse(res, response, 'Registrasi berhasil', 201);
  } catch (error) {
    return errorResponse(res, 'Registrasi gagal', 500, error);
  }
}

export async function getProfile(req: Request, res: Response) {
  try {
    const userId = req.user?.userId;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        fullName: true,
        role: true,
        createdAt: true
      }
    });

    return successResponse(res, user, 'Berhasil mengambil profil');
  } catch (error) {
    return errorResponse(res, 'Gagal mengambil profil', 500, error);
  }
}