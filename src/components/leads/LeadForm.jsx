import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { POLICY_PLANS, LEAD_SOURCES } from '../../data/mockData';

const empty = {
  name: '', phone: '', email: '',
  plan: 'Endowment', sumAssured: 500000,
  source: 'Referral', status: 'New',
  assignedAgent: '', notes: '',
};

export default function LeadForm({ lead, onClose }) {
  const { agents, addLead, updateLead } = useApp();
  const isEdit = !!lead;
  const [form, setForm] = useState(isEdit ? { ...lead } : { ...empty });

  useEffect(() => { if (lead) setForm({ ...lead }); }, [lead]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, sumAssured: parseInt(form.sumAssured) || 0 };
    if (isEdit) updateLead(data);
    else        addLead(data);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Prospect Name *</label>
          <input className="input" required value={form.name} onChange={e => set('name', e.target.value)} placeholder="Full Name" />
        </div>
        <div>
          <label className="label">Phone *</label>
          <input className="input" required value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="10-digit" />
        </div>
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="email@example.com" />
        </div>
        <div>
          <label className="label">Preferred Plan *</label>
          <select className="input" value={form.plan} onChange={e => set('plan', e.target.value)} required>
            {POLICY_PLANS.map(p => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Est. Sum Assured (₹)</label>
          <input className="input" type="number" min={0} value={form.sumAssured} onChange={e => set('sumAssured', e.target.value)} />
        </div>
        <div>
          <label className="label">Lead Source</label>
          <select className="input" value={form.source} onChange={e => set('source', e.target.value)}>
            {LEAD_SOURCES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Status</label>
          <select className="input" value={form.status} onChange={e => set('status', e.target.value)}>
            {['New', 'Interested', 'In-Progress'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Assign Agent</label>
          <select className="input" value={form.assignedAgent} onChange={e => set('assignedAgent', e.target.value)}>
            <option value="">-- Select Agent --</option>
            {agents.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="label">Notes</label>
        <textarea className="input" rows={2} value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Any additional notes..." />
      </div>
      <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
        <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
        <button type="submit" className="btn-primary">{isEdit ? 'Update Lead' : 'Add Lead'}</button>
      </div>
    </form>
  );
}
