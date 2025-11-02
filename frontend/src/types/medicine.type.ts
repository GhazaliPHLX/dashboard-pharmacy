export interface Medicine {
  id: string;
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

export interface Stats {
  totalMedicines: number;
  totalStock: number;
  lowStock: number;
  monthlyIn: number;
  monthlyOut: number;
}

export interface LowStockAlert {
  id: string;
  name: string;
  stock: number;
  minStock: number;
}