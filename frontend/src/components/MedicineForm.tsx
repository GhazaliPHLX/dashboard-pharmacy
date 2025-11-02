import React, { useState } from "react";
import { Save, X } from "lucide-react";
import type { Medicine } from "../types/medicine";

export default function MedicineForm({
  onSave,
  onCancel,
}: {
  onSave: (m: Medicine) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState({
    name: "",
    stock: "",
    price: "",
    category: "",
    expirationDate: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newMedicine: Medicine = {
      id: Date.now().toString(),
      name: form.name,
      stock: Number(form.stock),
      price: Number(form.price),
      category: form.category,
      expirationDate: form.expirationDate,
    };
    onSave(newMedicine);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4 border">
      <h2 className="text-xl font-semibold">Tambah Obat Baru</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nama obat"
          className="border rounded-md px-3 py-2"
          required
        />
        <input
          name="stock"
          type="number"
          value={form.stock}
          onChange={handleChange}
          placeholder="Jumlah stok"
          className="border rounded-md px-3 py-2"
          required
        />
        <input
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          placeholder="Harga per unit"
          className="border rounded-md px-3 py-2"
          required
        />
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="border rounded-md px-3 py-2"
          required
        >
          <option value="">Pilih kategori</option>
          <option value="Analgesik">Analgesik</option>
          <option value="Antibiotik">Antibiotik</option>
        </select>
        <input
          name="expirationDate"
          type="date"
          value={form.expirationDate}
          onChange={handleChange}
          className="border rounded-md px-3 py-2 sm:col-span-2"
          required
        />
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300"
        >
          <X className="w-4 h-4" /> Batal
        </button>
        <button
          type="submit"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          <Save className="w-4 h-4" /> Simpan
        </button>
      </div>
    </form>
  );
}
