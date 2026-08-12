import React from 'react';
import { useApp } from '../../context/AppContext';
import { DEAL_STAGES } from '../../data/mockData';
import { ArrowRight } from 'lucide-react';

const stageColors = {
  'Proposal Submitted':   { bg: 'bg-blue-500',   light: 'bg-blue-50',   text: 'text-blue-700' },
  'Medical Verification': { bg: 'bg-orange-500',  light: 'bg-orange-50', text: 'text-orange-700' },
  'Premium Paid':         { bg: 'bg-purple-500',  light: 'bg-purple-50', text: 'text-purple-700' },
  'Policy Bond Issued':   { bg: 'bg-emerald-500', light: 'bg-emerald-50',text: 'text-emerald-700' },
};

export default function PipelineBreakdown() {
  const { leads, deals } = useApp();

  const pipeline = {
    'New Leads':      leads.filter(l => l.status === 'New').length,
    'Interested':     leads.filter(l => l.status === 'Interested').length,
    'In-Progress':    leads.filter(l => l.status === 'In-Progress').length,
    'Converted':      leads.filter(l => l.status === 'Converted').length,
  };

  const stageCounts = DEAL_STAGES.reduce((acc, s) => {
    acc[s] = deals.filter(d => d.stage === s).length;
    return acc;
  }, {});

  return (
    <div className="card">
      <h2 className="section-title mb-5">Deal Pipeline</h2>

      {/* Lead funnel */}
      <div className="mb-5">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Lead Funnel</p>
        <div className="flex items-center gap-1 flex-wrap">
          {Object.entries(pipeline).map(([label, count], i, arr) => (
            <React.Fragment key={label}>
              <div className="flex-1 min-w-16 text-center">
                <div className="bg-[#1E3A8A] text-white rounded-xl py-2 px-3">
                  <p className="text-lg font-bold">{count}</p>
                  <p className="text-xs text-blue-200 leading-tight">{label}</p>
                </div>
              </div>
              {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-gray-300 flex-shrink-0" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Deal stages */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Active Deals by Stage</p>
        <div className="space-y-2">
          {DEAL_STAGES.map(stage => {
            const c = stageColors[stage];
            const count = stageCounts[stage] || 0;
            const maxCount = Math.max(...Object.values(stageCounts), 1);
            const width = `${Math.max((count / maxCount) * 100, 8)}%`;
            return (
              <div key={stage} className={`flex items-center gap-3 ${c.light} rounded-xl px-3 py-2.5`}>
                <div className={`w-2.5 h-2.5 rounded-full ${c.bg} flex-shrink-0`} />
                <span className={`text-xs font-semibold ${c.text} flex-1 truncate`}>{stage}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-white/60 rounded-full h-1.5 overflow-hidden">
                    <div className={`${c.bg} h-1.5 rounded-full transition-all`} style={{ width }} />
                  </div>
                  <span className={`text-xs font-bold ${c.text} w-4 text-right`}>{count}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
