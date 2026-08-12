import React from 'react';
import { Edit2, Trash2, Eye, Phone } from 'lucide-react';
import { formatINR } from '../../context/AppContext';
import Badge from '../ui/Badge';
import ProgressBar from '../ui/ProgressBar';

// ── Mobile card for one agent ─────────────────────────────────────────────────
function AgentMobileCard({ agent, onView, onEdit, onDelete }) {
  const pct = Math.round((agent.policiesAchieved / agent.policiesTarget) * 100);
  const initials = agent.name.split(' ').map(n => n[0]).slice(0, 2).join('');
  const hue = parseInt(agent.id.replace('A', '')) * 47 % 360;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Color strip */}
      <div className="h-1" style={{ background: `hsl(${hue}, 60%, 50%)` }} />
      <div className="p-4 space-y-3">
        {/* Header row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
              style={{ background: `hsl(${hue}, 60%, 50%)` }}
            >
              {initials}
            </div>
            <div className="min-w-0">
              <p className="font-bold text-gray-900 text-sm truncate">{agent.name}</p>
              <p className="text-xs text-gray-400 font-mono">{agent.code}</p>
            </div>
          </div>
          <Badge label={agent.designation} />
        </div>

        {/* Phone */}
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Phone className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{agent.phone}</span>
          <span className="text-gray-300">·</span>
          <span>{agent.city}</span>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-blue-50 rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold text-[#1E3A8A]">
              {agent.policiesAchieved}
              <span className="text-sm font-normal text-gray-400">/{agent.policiesTarget}</span>
            </p>
            <p className="text-xs text-gray-500">Policies</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-2.5 text-center">
            <p className="text-sm font-bold text-amber-700 leading-tight">{formatINR(agent.totalPremium)}</p>
            <p className="text-xs text-gray-500">Premium</p>
          </div>
        </div>

        {/* Progress bar */}
        <div>
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>Target Progress</span>
            <span className="font-semibold">{pct}%</span>
          </div>
          <ProgressBar value={agent.policiesAchieved} max={agent.policiesTarget} showLabel={false} size="sm" />
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1 border-t border-gray-50">
          <button
            onClick={() => onView(agent)}
            className="flex-1 flex items-center justify-center gap-1.5 bg-[#1E3A8A] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-blue-900 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" /> View Profile
          </button>
          <button
            onClick={() => onEdit(agent)}
            className="p-2.5 rounded-xl bg-amber-50 text-amber-500 hover:bg-amber-100 transition-colors"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(agent.id)}
            className="p-2.5 rounded-xl bg-red-50 text-red-400 hover:bg-red-100 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AgentTable({ agents, onView, onEdit, onDelete }) {
  if (agents.length === 0) {
    return (
      <div className="card text-center py-16">
        <p className="text-gray-400 font-medium">No agents match your search.</p>
      </div>
    );
  }

  return (
    <>
      {/* ── MOBILE: card list (hidden on lg+) ──────────────────────────────── */}
      <div className="lg:hidden space-y-3">
        {agents.map(agent => (
          <AgentMobileCard
            key={agent.id}
            agent={agent}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      {/* ── DESKTOP: full table (hidden below lg, unchanged) ───────────────── */}
      <div className="hidden lg:block card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="table-th rounded-tl-2xl">Agent</th>
                <th className="table-th">Code</th>
                <th className="table-th">Designation</th>
                <th className="table-th">Policies</th>
                <th className="table-th">Premium</th>
                <th className="table-th">Progress</th>
                <th className="table-th">City</th>
                <th className="table-th rounded-tr-2xl">Actions</th>
              </tr>
            </thead>
            <tbody>
              {agents.map(agent => {
                const pct = Math.round((agent.policiesAchieved / agent.policiesTarget) * 100);
                return (
                  <tr key={agent.id} className="hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => onView(agent)}>
                    <td className="table-td">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {agent.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{agent.name}</p>
                          <p className="text-xs text-gray-400">{agent.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="table-td font-mono text-xs text-gray-600">{agent.code}</td>
                    <td className="table-td"><Badge label={agent.designation} /></td>
                    <td className="table-td">
                      <span className="font-semibold text-gray-900">{agent.policiesAchieved}</span>
                      <span className="text-gray-400">/{agent.policiesTarget}</span>
                    </td>
                    <td className="table-td font-semibold text-gray-900">{formatINR(agent.totalPremium)}</td>
                    <td className="table-td w-32">
                      <ProgressBar value={agent.policiesAchieved} max={agent.policiesTarget} showLabel={false} size="sm" />
                      <span className="text-xs text-gray-400">{pct}%</span>
                    </td>
                    <td className="table-td text-gray-500">{agent.city}</td>
                    <td className="table-td">
                      <div className="flex gap-1" onClick={e => e.stopPropagation()}>
                        <button onClick={() => onView(agent)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 transition-colors" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => onEdit(agent)} className="p-1.5 rounded-lg hover:bg-amber-50 text-amber-500 transition-colors" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => onDelete(agent.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-400 transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
