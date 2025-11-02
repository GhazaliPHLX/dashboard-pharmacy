
export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <div 
          className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-300" 
          style={{ borderTopColor: 'var(--color-primary)' }}
        ></div>
        <p className="mt-4 text-gray-600">Memuat data...</p>
      </div>
    </div>
  );
}
