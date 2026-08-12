import React, { useState } from 'react';
import { useApp, formatINR } from '../../context/AppContext';
import { POLICY_PLANS } from '../../data/mockData';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function ConvertModal({ lead, onClose }) {
  const { agents, convertLead } = useApp();
  const [form, setForm] = useState({
    plan: lead.plan,
    sumAssured: lead.sumAssured,
    annualPremium: Math.round(lead.sumAssured * 0.055),
    agentId: lead.assignedAgent || '',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleConvert = (e) => {
    e.preventDefault();
    convertLead(lead.id, {
      ...form,
      sumAssured: parseInt(form.sumAssured) || 0,
      annualPremium: parseInt(form.annualPremium) || 0,
    });
    onClose();
  };

  return (
    <form onSubmit={handleConvert} className="space-y-5">
      {/* Lead summary */}
      <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
        <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">Converting Lead</p>
        <p className="font-bold text-gray-900">{lead.name}</p>
        <p className="text-sm text-gray-500">{lead.phone} · {lead.source}</p>
      </div>

      {/* Flow indicator */}
      <div className="flex items-center justify-center gap-3 text-xs font-semibold">
        <span className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg">Lead</span>
        <ArrowRight className="w-4 h-4 text-gray-400" />
        <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-lg">Contact</span>
        <span className="text-gray-400">+</span>
        <span className="bg-purple-100 text-purple-700 px-3 py-1.5 rounded-lg">Deal</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Policy Plan *</label>
          <select className="input" value={form.plan} onChange={e => set('plan', e.target.value)} required>
            {POLICY_PLANS.map(p => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Assign Agent *</label>
          <select className="input" value={form.agentId} onChange={e => set('agentId', e.target.value)} required>
            <option value="">-- Select Agent --</option>
            {agents.map(a => <option key={a.id} value={a.id}>{a.name} ({a.code})</option>)}
          </select>
        </div>
        <div>
          <label className="label">Sum Assured (₹) *</label>
          <input className="input" type="number" min={0} value={form.sumAssured}
            onChange={e => set('sumAssured', e.target.value)} required />
        </div>
        <div>
          <label className="label">Annual Premium (₹) *</label>
          <input className="input" type="number" min={0} value={form.annualPremium}
            onChange={e => set('annualPremium', e.target.value)} required />
          <p className="text-xs text-gray-400 mt-1">Auto-estimated at ~5.5% of sum assured</p>
        </div>
      </div>

      {/* Summary card */}
      <div className="bg-gray-50 rounded-xl p-4 space-y-2">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Deal Summary</p>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Sum Assured</span>
          <span className="font-bold text-gray-900">{formatINR(parseInt(form.sumAssured) || 0)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Annual Premium</span>
          <span className="font-bold text-amber-600">{formatINR(parseInt(form.annualPremium) || 0)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Initial Stage</span>
          <span className="font-semibold text-blue-700">Proposal Submitted</span>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
        <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
        <button type="submit" className="btn-primary">
          <CheckCircle className="w-4 h-4" />
          Confirm Conversion
        </button>
      </div>
    </form>
  );
}
