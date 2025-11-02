import { useNavigate } from 'react-router-dom';
import { Plus, Package, Download, LogOut, User } from 'lucide-react';
import { authUtils } from '../../utils/auth';

interface HeaderProps {
  onAddMedicine: () => void;
  onExport: () => void;
}

export default function Header({ onAddMedicine, onExport }: HeaderProps) {
  const navigate = useNavigate();
  const user = authUtils.getUser();

  const handleLogout = () => {
    if (window.confirm('Apakah Anda yakin ingin logout?')) {
      authUtils.logout();
      navigate('/login');
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-4">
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

          <div className="flex items-center gap-3">
            {/* User Info */}
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
              <User className="w-4 h-4 text-gray-600" />
              <div className="text-sm">
                <p className="font-medium" style={{ color: 'var(--color-text-main)' }}>
                  {user?.fullName}
                </p>
                <p className="text-xs text-gray-500">{user?.role}</p>
              </div>
            </div>

            {/* Action Buttons */}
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

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium shadow-md hover:shadow-lg transition-all text-white"
              style={{ backgroundColor: 'var(--color-accent)' }}
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}