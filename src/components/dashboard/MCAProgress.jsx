import React from 'react';
import { useApp } from '../../context/AppContext';
import ProgressBar from '../ui/ProgressBar';
import { formatINR } from '../../context/AppContext';
import Badge from '../ui/Badge';

export default function MCAProgress() {
  const { agents } = useApp();
  const mcaAgents = agents.filter(a => a.designation === 'MCA');

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-title">MCA Agent Progress</h2>
        <span className="text-xs bg-[#1E3A8A]/10 text-[#1E3A8A] font-semibold px-3 py-1 rounded-full">
          {mcaAgents.length} MCA Agents
        </span>
      </div>
      <div className="space-y-5">
        {mcaAgents.map(agent => {
          const pct = Math.round((agent.policiesAchieved / agent.policiesTarget) * 100);
          return (
            <div key={agent.id}>
              <div className="flex items-center justify-between mb-1.5">
                <div>
                  <span className="text-sm font-semibold text-gray-800">{agent.name}</span>
                  <span className="text-xs text-gray-400 ml-2">({agent.code})</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge label={agent.mcaStatus} />
                  <span className="text-xs font-bold text-gray-700">{pct}%</span>
                </div>
              </div>
              <ProgressBar value={agent.policiesAchieved} max={agent.policiesTarget} showLabel={false} size="md" />
              <div className="flex justify-between mt-1">
                <span className="text-xs text-gray-400">{agent.policiesAchieved} policies done</span>
                <span className="text-xs text-gray-400">Target: {agent.policiesTarget}</span>
              </div>
              <div className="mt-1.5">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Premium: {formatINR(agent.totalPremium)}</span>
                  <span>Target: {formatINR(agent.premiumTarget)}</span>
                </div>
                <ProgressBar
                  value={agent.totalPremium} max={agent.premiumTarget}
                  showLabel={false} size="sm"
                  color={agent.totalPremium >= agent.premiumTarget ? 'bg-emerald-500' : 'bg-amber-400'}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
