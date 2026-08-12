import React from 'react';

export default function KPICard({ title, value, subtitle, icon: Icon, iconBg, trend, trendLabel }) {
  const isPositive = trend >= 0;
  return (
    <div className="card hover:shadow-md transition-shadow duration-200 group p-4 sm:p-6">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 leading-tight">{title}</p>
          <p className="text-xl sm:text-3xl font-bold text-gray-900 leading-none truncate">{value}</p>
          {subtitle && (
            <p className="text-[10px] sm:text-xs text-gray-400 mt-1 leading-tight">{subtitle}</p>
          )}
        </div>
        <div className={`w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 ${iconBg} group-hover:scale-110 transition-transform duration-200`}>
          {Icon && <Icon className="w-4 h-4 sm:w-6 sm:h-6" />}
        </div>
      </div>
      {trend !== undefined && (
        <div className="mt-3 pt-3 border-t border-gray-50 flex items-center gap-1.5">
          <span className={`text-xs font-semibold ${isPositive ? 'text-green-600' : 'text-red-500'}`}>
            {isPositive ? '▲' : '▼'} {Math.abs(trend)}%
          </span>
          <span className="text-xs text-gray-400 hidden sm:inline">{trendLabel || 'vs last month'}</span>
        </div>
      )}
    </div>
  );
}
