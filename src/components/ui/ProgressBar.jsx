import React from 'react';

export default function ProgressBar({ value, max, showLabel = true, size = 'md', colorAuto = true, color }) {
  const pct = max > 0 ? Math.min(Math.round((value / max) * 100), 100) : 0;

  let barColor = color || 'bg-blue-500';
  if (colorAuto && !color) {
    if (pct >= 100) barColor = 'bg-emerald-500';
    else if (pct >= 80) barColor = 'bg-green-500';
    else if (pct >= 50) barColor = 'bg-amber-500';
    else barColor = 'bg-red-400';
  }

  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };

  return (
    <div className="w-full">
      <div className={`w-full bg-gray-100 rounded-full overflow-hidden ${heights[size]}`}>
        <div
          className={`${barColor} ${heights[size]} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between mt-1">
          <span className="text-xs text-gray-500">{pct}%</span>
          <span className="text-xs text-gray-400">{value} / {max}</span>
        </div>
      )}
    </div>
  );
}
