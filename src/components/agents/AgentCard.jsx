import React from 'react';
import { Phone, Mail, Edit2, Trash2, Eye } from 'lucide-react';
import { formatINR } from '../../context/AppContext';
import Badge from '../ui/Badge';
import ProgressBar from '../ui/ProgressBar';

export default function AgentCard({ agent, onView, onEdit, onDelete }) {
  const pct = Math.round((agent.policiesAchieved / agent.policiesTarget) * 100);
  const initials = agent.name.split(' ').map(n => n[0]).slice(0, 2).join('');
  const hue = parseInt(agent.id.replace('A', '')) * 47 % 360;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group">
      {/* Top color strip */}
      <div className="h-1.5 w-full" style={{ background: `hsl(${hue}, 60%, 50%)` }} />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow"
              style={{ background: `hsl(${hue}, 60%, 50%)` }}
            >
              {initials}
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm leading-tight">{agent.name}</h3>
              <p className="text-xs text-gray-400">{agent.code}</p>
            </div>
          </div>
          <Badge label={agent.designation} />
        </div>

        {/* Contact */}
        <div className="space-y-1 mb-3">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Phone className="w-3.5 h-3.5" />
            <span>{agent.phone}</span>
          </div>
          {agent.email && (
            <div className="flex items-center gap-2 text-xs text-gray-500 truncate">
              <Mail className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{agent.email}</span>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="bg-blue-50 rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold text-[#1E3A8A]">{agent.policiesAchieved}</p>
            <p className="text-xs text-gray-500">Policies</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-2.5 text-center">
            <p className="text-sm font-bold text-amber-700 leading-tight">{formatINR(agent.totalPremium)}</p>
            <p className="text-xs text-gray-500">Premium</p>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>Target Progress</span>
            <span>{pct}%</span>
          </div>
          <ProgressBar value={agent.policiesAchieved} max={agent.policiesTarget} showLabel={false} size="sm" />
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button onClick={() => onView(agent)} className="btn-secondary btn-sm flex-1 justify-center">
            <Eye className="w-3.5 h-3.5" /> View
          </button>
          <button onClick={() => onEdit(agent)} className="btn-secondary btn-sm px-2.5">
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => onDelete(agent.id)} className="btn-sm px-2.5 text-red-500 hover:bg-red-50 border border-gray-200 rounded-lg transition-colors">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
