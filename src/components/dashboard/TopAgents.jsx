import React from 'react';
import { useApp, formatINR } from '../../context/AppContext';
import { Trophy, TrendingUp } from 'lucide-react';
import Badge from '../ui/Badge';

export default function TopAgents() {
  const { agents } = useApp();

  const sorted = [...agents]
    .sort((a, b) => b.totalPremium - a.totalPremium)
    .slice(0, 5);

  const medalColors = ['text-amber-500', 'text-gray-400', 'text-amber-700', 'text-gray-500', 'text-gray-500'];

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-5">
        <Trophy className="w-5 h-5 text-amber-500" />
        <h2 className="section-title">Top Performing Agents</h2>
      </div>
      <div className="space-y-3">
        {sorted.map((agent, i) => {
          const pct = Math.round((agent.policiesAchieved / agent.policiesTarget) * 100);
          return (
            <div key={agent.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
              <span className={`text-xl font-black w-6 text-center ${medalColors[i]}`}>
                {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
              </span>
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                style={{ background: `hsl(${(i * 60 + 210) % 360}, 60%, 50%)` }}>
                {agent.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 truncate">{agent.name}</p>
                <p className="text-xs text-gray-400">{formatINR(agent.totalPremium)} · {pct}% achieved</p>
              </div>
              <Badge label={agent.designation} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
