import { Package, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import StatCard from './StatCard';
import type { Stats } from '../../types/medicine.type';

interface StatsSectionProps {
  stats: Stats;
}

export default function StatsSection({ stats }: StatsSectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard 
        title="Total Jenis Obat" 
        value={stats.totalMedicines}
        icon={Package}
        colorVar="--color-primary"
      />
      <StatCard 
        title="Total Stok" 
        value={stats.totalStock}
        icon={TrendingUp}
        trend="up"
        trendValue={`+${stats.monthlyIn} bulan ini`}
        colorVar="--color-accent-alt"
      />
      <StatCard 
        title="Stok Menipis" 
        value={stats.lowStock}
        icon={AlertCircle}
        colorVar="--color-accent"
      />
      <StatCard 
        title="Obat Keluar" 
        value={stats.monthlyOut}
        icon={TrendingDown}
        colorVar="--color-secondary"
      />
    </div>
  );
}