export interface CreateMedicineDTO {
  code: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
  price: number;
  expiryDate: string;
  manufacturer: string;
  description?: string;
}

export interface UpdateMedicineDTO {
  code?: string;
  name?: string;
  category?: string;
  stock?: number;
  minStock?: number;
  unit?: string;
  price?: number;
  expiryDate?: string;
  manufacturer?: string;
  description?: string;
}

export interface StatsResponse {
  totalMedicines: number;
  totalStock: number;
  lowStock: number;
  monthlyIn: number;
  monthlyOut: number;
}