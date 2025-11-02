import { Eye, Edit2, Trash2 } from "lucide-react";
import type { Medicine } from "../types/medicine";

export default function MedicineTable({ data }: { data: Medicine[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-200 text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Nama Obat</th>
            <th className="p-2 border">Stok</th>
            <th className="p-2 border">Harga</th>
            <th className="p-2 border">Kategori</th>
            <th className="p-2 border">Kadaluarsa</th>
            <th className="p-2 border">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.length ? (
            data.map((m) => (
              <tr key={m.id} className="text-center hover:bg-gray-50">
                <td className="p-2 border">{m.name}</td>
                <td className="p-2 border">{m.stock}</td>
                <td className="p-2 border">
                  Rp {m.price.toLocaleString("id-ID")}
                </td>
                <td className="p-2 border">{m.category}</td>
                <td className="p-2 border">{m.expirationDate}</td>
                <td className="p-2 border flex justify-center gap-2">
                  <Eye className="w-4 h-4 text-blue-500" />
                  <Edit2 className="w-4 h-4 text-yellow-500" />
                  <Trash2 className="w-4 h-4 text-red-500" />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="p-4 text-gray-500 italic text-center">
                Tidak ada data obat.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
