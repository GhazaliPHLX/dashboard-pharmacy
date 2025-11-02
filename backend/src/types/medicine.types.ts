export interface CreateMedicineDTO {
  code: string;
  name: string;
  categoryId: string;  // CHANGED: dari 'category' jadi 'categoryId'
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
  categoryId?: string;  // CHANGED: dari 'category' jadi 'categoryId'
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

export interface TransactionItemDTO {
  medicineId: string;
  quantity: number;
}

export interface CreateTransactionDTO {
  items: TransactionItemDTO[];
  paymentMethod?: string;
  notes?: string;
}