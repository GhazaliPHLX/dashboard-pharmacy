import TableActionButtons from "./TableActionButtons";
import type { Medicine } from "../../types/medicine.type";

interface MedicineTableProps {
  medicines: Medicine[];
  onEdit: (med: Medicine) => void;
  onDelete: (med: Medicine) => void;
  onView: (med: Medicine) => void;
}

export default function MedicineTable({
  medicines,
  onEdit,
  onDelete,
  onView,
}: MedicineTableProps) {
  const getStatusBadge = (stock: number, minStock: number) => {
    if (stock === 0) {
      return { label: "Stok Habis", class: "bg-red-100 text-red-800" };
    } else if (stock < minStock) {
      return { label: "Stok Menipis", class: "bg-yellow-100 text-yellow-800" };
    } else {
      return { label: "Tersedia", class: "bg-green-100 text-green-800" };
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead
            style={{
              backgroundColor: "var(--color-primary)",
              color: "var(--color-text-invert)",
            }}
          >
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Kode Obat
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Nama Obat
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Kategori
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Stok
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Satuan
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Harga
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Kadaluarsa
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold">
                Status
              </th>
              <th className="px-6 py-3 text-center text-sm font-semibold">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {medicines.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-6 py-8 text-center text-gray-500">
                  Tidak ada data obat
                </td>
              </tr>
            ) : (
              medicines.map((med) => {
                const status = getStatusBadge(med.stock, med.minStock);
                return (
                  <tr
                    key={med.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {med.code}
                    </td>
                    <td
                      className="px-6 py-4 text-sm font-medium"
                      style={{ color: "var(--color-text-main)" }}
                    >
                      {med.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {med.category}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={
                          med.stock < med.minStock ? "font-semibold" : ""
                        }
                        style={
                          med.stock < med.minStock
                            ? { color: "var(--color-accent)" }
                            : {}
                        }
                      >
                        {med.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {med.unit}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      Rp {med.price.toLocaleString("id-ID")}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(med.expiryDate).toLocaleDateString("id-ID")}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status.class}`}
                      >
                        {status.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <TableActionButtons
                        medicine={med}
                        onView={onView}
                        onEdit={onEdit}
                        onDelete={onDelete}
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
