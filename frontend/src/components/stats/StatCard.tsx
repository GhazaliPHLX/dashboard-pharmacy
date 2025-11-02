import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ElementType;
  trend?: 'up' | 'down';
  trendValue?: string;
  colorVar: string;
}

export default function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  trendValue, 
  colorVar 
}: StatCardProps) {
  return (
    <div 
      className="bg-white rounded-lg shadow-md p-6 border-l-4 hover:shadow-lg transition-shadow" 
      style={{ borderLeftColor: `var(${colorVar})` }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <h3 className="text-2xl font-bold" style={{ color: 'var(--color-text-main)' }}>
            {Number(value ?? 0).toLocaleString('id-ID')}
          </h3>
          {trend && trendValue && (
            <div className="flex items-center mt-2 text-sm">
              {trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
              )}
              <span className={trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                {trendValue}
              </span>
            </div>
          )}
        </div>
        <div className="p-3 rounded-full" style={{ backgroundColor: `var(${colorVar})20` }}>
          <Icon className="w-8 h-8" style={{ color: `var(${colorVar})` }} />
        </div>
      </div>
    </div>
  );
}