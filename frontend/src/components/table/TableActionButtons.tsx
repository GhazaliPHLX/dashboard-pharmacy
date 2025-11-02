import { Eye, Edit2, Trash2 } from 'lucide-react';
import type { Medicine } from '../../types/medicine.type';

interface TableActionButtonsProps {
  medicine: Medicine;
  onView: (med: Medicine) => void;
  onEdit: (med: Medicine) => void;
  onDelete: (med: Medicine) => void;
}

export default function TableActionButtons({ 
  medicine, 
  onView, 
  onEdit, 
  onDelete 
}: TableActionButtonsProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      <button 
        onClick={() => onView(medicine)}
        className="p-1.5 rounded transition-colors hover:text-white"
        style={{ color: 'var(--color-primary)' }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-primary)'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        title="Lihat Detail"
      >
        <Eye className="w-4 h-4" />
      </button>
      <button 
        onClick={() => onEdit(medicine)}
        className="p-1.5 rounded transition-colors hover:text-white"
        style={{ color: 'var(--color-accent-alt)' }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-accent-alt)'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        title="Edit"
      >
        <Edit2 className="w-4 h-4" />
      </button>
      <button 
        onClick={() => onDelete(medicine)}
        className="p-1.5 rounded transition-colors hover:text-white"
        style={{ color: 'var(--color-accent)' }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-accent)'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        title="Hapus"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}