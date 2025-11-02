import { useState, useEffect } from "react";
import axios from "../api/axiosInstance";
import Header from "../components/layout/Header";
import LoadingSpinner from "../components/layout/LoadingSpinner";
import StatsSection from "../components/stats/StatsSection";
import AlertSection from "../components/alerts/AlertSection";
import SearchFilter from "../components/search/SearchFilter";
import MedicineTable from "../components/table/MedicineTable";
import type { Medicine, Stats, LowStockAlert } from "../types/medicine.type";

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

  const fetchMedicines = async () => {
    try {
      const response = await axios.get("/medicines");
      console.log("Medicines response:", response.data);

      const data = response.data;
      // --- PERBAIKAN DI SINI ---
      setMedicines(data.data || []);
    } catch (error) {
      console.error("Error fetching medicines:", error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get("/statistics");
      console.log("Stats response:", response.data);

      const data = response.data;
      // --- PERBAIKAN DI SINI ---
      setStats(
        data.data || { // Mengakses .data yang berisi objek stats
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

  const fetchLowStockAlerts = async () => {
    try {
      const response = await axios.get("/medicines/low-stock");
      console.log("Low stock alerts response:", response.data);

      const data = response.data;
      // --- PERBAIKAN DI SINI ---
      setLowStockAlerts(data.data || []); // Mengakses .data yang berisi array alerts
    } catch (error) {
      console.error("Error fetching low stock alerts:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get("/categories");
      console.log("Categories response:", response.data);

      const data = response.data;
      // --- PERBAIKAN DI SINI ---
      const categoryList = data.data || []; // Mengakses .data yang berisi array kategori
      setCategories(["Semua", ...categoryList]);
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
        await fetchAllData();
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

  // Logika filter ini sudah benar, akan bekerja setelah state 'medicines' terisi
  const filteredMedicines = Array.isArray(medicines)
    ? medicines.filter((med) => {
        const matchesSearch =
          med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          med.code.toLowerCase().includes(searchTerm.toLowerCase());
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