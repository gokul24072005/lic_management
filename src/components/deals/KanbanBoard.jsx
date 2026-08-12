import React, { useState } from 'react';
import { useApp, formatINR, formatDate } from '../../context/AppContext';
import { DEAL_STAGES } from '../../data/mockData';
import Badge from '../ui/Badge';
import { ChevronRight, Trash2 } from 'lucide-react';

const stageConfig = {
  'Proposal Submitted':   { color: 'border-t-blue-500',   headerBg: 'bg-blue-500',   icon: '📄' },
  'Medical Verification': { color: 'border-t-orange-500', headerBg: 'bg-orange-500', icon: '🏥' },
  'Premium Paid':         { color: 'border-t-purple-500', headerBg: 'bg-purple-500', icon: '💳' },
  'Policy Bond Issued':   { color: 'border-t-emerald-500',headerBg: 'bg-emerald-500',icon: '✅' },
};

function DealCard({ deal, onStageChange, onDelete }) {
  const { agents } = useApp();
  const agent = agents.find(a => a.id === deal.agentId);
  const currentIndex = DEAL_STAGES.indexOf(deal.stage);
  const nextStage = currentIndex < DEAL_STAGES.length - 1 ? DEAL_STAGES[currentIndex + 1] : null;

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-900 text-sm truncate">{deal.contactName}</p>
          <p className="text-xs text-gray-400">{deal.plan}</p>
        </div>
        <button onClick={() => onDelete(deal.id)} className="text-gray-300 hover:text-red-400 transition-colors ml-2">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="space-y-1 mb-3">
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Sum Assured</span>
          <span className="font-semibold text-gray-700">{formatINR(deal.sumAssured)}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">Annual Premium</span>
          <span className="font-bold text-amber-600">{formatINR(deal.annualPremium)}</span>
        </div>
        {agent && (
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Agent</span>
            <span className="font-medium text-gray-700 truncate ml-2 max-w-28">{agent.name.split(' ')[0]}</span>
          </div>
        )}
      </div>
      <div className="text-xs text-gray-400 mb-3">{formatDate(deal.updatedDate)}</div>
      {nextStage && (
        <button
          onClick={() => onStageChange({ ...deal, stage: nextStage })}
          className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg py-2 transition-colors"
        >
          Advance to {nextStage.split(' ')[0]}... <ChevronRight className="w-3.5 h-3.5" />
        </button>
      )}
      {!nextStage && (
        <div className="w-full text-center text-xs font-semibold text-emerald-600 bg-emerald-50 rounded-lg py-2">
          🎉 Policy Issued!
        </div>
      )}
    </div>
  );
}

export default function KanbanBoard() {
  const { deals, updateDeal, deleteDeal } = useApp();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {DEAL_STAGES.map(stage => {
        const cfg = stageConfig[stage];
        const stageDeals = deals.filter(d => d.stage === stage);
        return (
          <div key={stage} className={`bg-gray-50 rounded-2xl border-t-4 ${cfg.color} p-4`}>
            {/* Column header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-base">{cfg.icon}</span>
                <div>
                  <p className="text-xs font-bold text-gray-800 leading-tight">{stage}</p>
                  <p className="text-xs text-gray-400">{stageDeals.length} deal{stageDeals.length !== 1 ? 's' : ''}</p>
                </div>
              </div>
              <span className={`${cfg.headerBg} text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center`}>
                {stageDeals.length}
              </span>
            </div>

            {/* Deal cards */}
            <div className="space-y-3 kanban-col">
              {stageDeals.length === 0 && (
                <div className="text-center py-8 text-xs text-gray-300 font-medium border-2 border-dashed border-gray-200 rounded-xl">
                  No deals here
                </div>
              )}
              {stageDeals.map(deal => (
                <DealCard
                  key={deal.id}
                  deal={deal}
                  onStageChange={updateDeal}
                  onDelete={deleteDeal}
                />
              ))}
            </div>

            {/* Column total */}
            {stageDeals.length > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-500 text-center font-medium">
                {formatINR(stageDeals.reduce((s, d) => s + d.annualPremium, 0))} premium
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
