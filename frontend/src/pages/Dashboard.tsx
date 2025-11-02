import { useState, useEffect } from "react";
import axios from "../api/axiosInstance";
import Header from "../components/layout/Header";
import LoadingSpinner from "../components/layout/LoadingSpinner";
import StatsSection from "../components/stats/StatsSection";
import AlertSection from "../components/alerts/AlertSection";
import SearchFilter from "../components/search/SearchFilter";
import MedicineTable from "../components/table/MedicineTable";
import type { Medicine, Stats, LowStockAlert } from "../types/medicine.type";

// Menambahkan tipe untuk objek kategori (opsional tapi best practice)
type Category = {
  id: string;
  name: string;
  // tambahkan properti lain jika ada, cth: createdAt, updatedAt
};

export default function Dashboard() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalMedicines: 0,
    totalStock: 0,
    lowStock: 0,
    monthlyIn: 0,
    monthlyOut: 0,
  });
  const [lowStockAlerts, setLowStockAlerts] = useState<LowStockAlert[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [categories, setCategories] = useState<string[]>(["Semua"]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchMedicines(),
        fetchStats(),
        fetchLowStockAlerts(),
        fetchCategories(),
      ]);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fungsi ini sudah benar
  const fetchMedicines = async () => {
    try {
      const response = await axios.get("/medicines");
      console.log("Medicines response:", response.data);
      const data = response.data;
      setMedicines(data.data || []);
    } catch (error) {
      console.error("Error fetching medicines:", error);
    }
  };

  // Fungsi ini sudah benar
  const fetchStats = async () => {
    try {
      const response = await axios.get("/statistics");
      console.log("Stats response:", response.data);
      const data = response.data;
      setStats(
        data.data || {
          totalMedicines: 0,
          totalStock: 0,
          lowStock: 0,
          monthlyIn: 0,
          monthlyOut: 0,
        }
      );
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  // Fungsi ini sudah benar
  const fetchLowStockAlerts = async () => {
    try {
      const response = await axios.get("/medicines/low-stock");
      console.log("Low stock alerts response:", response.data);
      const data = response.data;
      setLowStockAlerts(data.data || []);
    } catch (error) {
      console.error("Error fetching low stock alerts:", error);
    }
  };

  // --- INI ADALAH FUNGSI YANG DIPERBAIKI ---
  const fetchCategories = async () => {
    try {
      const response = await axios.get("/categories");
      console.log("Categories response:", response.data);

      const data = response.data;
      
      // 1. Dapatkan array object dari respons
      const categoryObjects: Category[] = data.data || []; 

      // 2. Ubah array object [ {id, name}, ... ] menjadi array string [ "name1", "name2", ... ]
      const categoryNames = categoryObjects.map((category) => category.name);

      // 3. Simpan array string ke state
      setCategories(["Semua", ...categoryNames]);

    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleEdit = (medicine: Medicine) => {
    console.log("Edit medicine:", medicine);
    // TODO: Modal edit
  };

  const handleDelete = async (medicine: Medicine) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus ${medicine.name}?`)) {
      try {
        await axios.delete(`/medicines/${medicine.id}`);
        await fetchAllData(); // Refresh data setelah delete
      } catch (error) {
        console.error("Error deleting medicine:", error);
      }
    }
  };

  const handleView = (medicine: Medicine) => {
    console.log("View medicine details:", medicine);
    // TODO: Modal detail
  };

  const handleAddMedicine = () => {
    console.log("Add new medicine");
    // TODO: Modal tambah
  };

  const handleExport = () => {
    console.log("Export data");
    // TODO: Export ke CSV/Excel
  };

  // Logika filter ini sudah benar
  const filteredMedicines = Array.isArray(medicines)
    ? medicines.filter((med) => {
        const matchesSearch =
          med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          med.code.toLowerCase().includes(searchTerm.toLowerCase());
        
        // Asumsi: med.category adalah string nama kategori, bukan object
        // Jika med.category adalah object, ini juga perlu diubah menjadi med.category.name
        const matchesCategory =
          selectedCategory === "Semua" || med.category === selectedCategory;
          
        return matchesSearch && matchesCategory;
      })
    : [];

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--color-base-light)" }}
    >
      <Header onAddMedicine={handleAddMedicine} onExport={handleExport} />

      <main className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <StatsSection stats={stats} />
            <AlertSection alerts={lowStockAlerts} />
            <SearchFilter
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              categories={categories}
            />
            <MedicineTable
              medicines={filteredMedicines}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onView={handleView}
            />
          </>
        )}
      </main>
    </div>
  );
}