import { Plus, Package, Download } from 'lucide-react';

interface HeaderProps {
  onAddMedicine: () => void;
  onExport: () => void;
}

export default function Header({ onAddMedicine, onExport }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--color-primary)' }}>
              <Package className="w-8 h-8" style={{ color: 'var(--color-text-invert)' }} />
            </div>
            <div>
              <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text-main)' }}>
                Kusuriya
              </h1>
              <p className="text-sm text-gray-600">Sistem Manajemen Obat RS UMMI</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={onExport}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium shadow-md hover:shadow-lg transition-all text-white"
              style={{ backgroundColor: 'var(--color-secondary)' }}
            >
              <Download className="w-5 h-5" />
              Export
            </button>
            <button 
              onClick={onAddMedicine}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium shadow-md hover:shadow-lg transition-all text-white"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <Plus className="w-5 h-5" />
              Tambah Obat
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
