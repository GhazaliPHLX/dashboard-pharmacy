import { useState, useEffect } from "react";
import Header from "../components/layout/Header";
import LoadingSpinner from "../components/layout/LoadingSpinner";
import StatsSection from "../components/stats/StatsSection";
import AlertSection from "../components/alerts/AlertSection";
import SearchFilter from "../components/search/SearchFilter";
import MedicineTable from "../components/table/MedicineTable";
import type { Medicine, Stats, LowStockAlert } from "../types/medicine.type";

const API_BASE_URL = "http://localhost:3001/api";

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
      // const response = await axios.get(`${API_BASE_URL}/medicines`);
      // setMedicines(response.data);
      console.log("Fetch medicines from:", `${API_BASE_URL}/medicines`);
    } catch (error) {
      console.error("Error fetching medicines:", error);
    }
  };

  const fetchStats = async () => {
    try {
      // const response = await axios.get(`${API_BASE_URL}/statistics`);
      // setStats(response.data);
      console.log("Fetch statistics from:", `${API_BASE_URL}/statistics`);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const fetchLowStockAlerts = async () => {
    try {
      // const response = await axios.get(`${API_BASE_URL}/medicines/low-stock`);
      // setLowStockAlerts(response.data);
      console.log(
        "Fetch low stock alerts from:",
        `${API_BASE_URL}/medicines/low-stock`
      );
    } catch (error) {
      console.error("Error fetching low stock alerts:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      // const response = await axios.get(`${API_BASE_URL}/categories`);
      // setCategories(['Semua', ...response.data]);
      console.log("Fetch categories from:", `${API_BASE_URL}/categories`);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleEdit = (medicine: Medicine) => {
    console.log("Edit medicine:", medicine);
    // TODO: Buka modal edit
  };

  const handleDelete = async (medicine: Medicine) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus ${medicine.name}?`)) {
      try {
        // await axios.delete(`${API_BASE_URL}/medicines/${medicine.id}`);
        // await fetchAllData();
        console.log("Delete medicine:", medicine.id);
      } catch (error) {
        console.error("Error deleting medicine:", error);
      }
    }
  };

  const handleView = (medicine: Medicine) => {
    console.log("View medicine details:", medicine);
    // TODO: Buka modal detail
  };

  const handleAddMedicine = () => {
    console.log("Add new medicine");
    // TODO: Buka modal tambah
  };

  const handleExport = () => {
    console.log("Export data");
    // TODO: Export ke CSV/Excel
  };

  const filteredMedicines = medicines.filter((med) => {
    const matchesSearch =
      med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      med.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "Semua" || med.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
