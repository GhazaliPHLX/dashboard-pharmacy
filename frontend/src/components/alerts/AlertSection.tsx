import { AlertCircle } from 'lucide-react';
import AlertCard from './AlertCard';
import type { LowStockAlert } from '../../types/medicine.type';

interface AlertSectionProps {
  alerts: LowStockAlert[];
}

export default function AlertSection({ alerts }: AlertSectionProps) {
  if (alerts.length === 0) return null;

  return (
    <div 
      className="rounded-lg p-6 mb-8" 
      style={{ backgroundColor: 'var(--color-accent)20' }}
    >
      <h2 
        className="text-lg font-bold mb-4 flex items-center gap-2" 
        style={{ color: 'var(--color-text-main)' }}
      >
        <AlertCircle className="w-5 h-5" style={{ color: 'var(--color-accent)' }} />
        Peringatan Stok Menipis
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {alerts.map((alert) => (
          <AlertCard key={alert.id} {...alert} />
        ))}
      </div>
    </div>
  );
}