import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { DESIGNATIONS } from '../../data/mockData';

const empty = {
  name: '', code: '', phone: '', email: '', designation: 'Direct',
  city: '', policiesTarget: 24, policiesAchieved: 0,
  totalPremium: 0, premiumTarget: 1000000,
  joinDate: new Date().toISOString().split('T')[0],
  club: '-', mcaStatus: 'N/A', monthlyBreakdown: [],
};

export default function AgentForm({ agent, onClose }) {
  const { addAgent, updateAgent } = useApp();
  const isEdit = !!agent;
  const [form, setForm] = useState(isEdit ? { ...agent } : { ...empty });

  useEffect(() => {
    if (agent) setForm({ ...agent });
  }, [agent]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...form,
      policiesTarget:  parseInt(form.policiesTarget)  || 0,
      policiesAchieved:parseInt(form.policiesAchieved)|| 0,
      totalPremium:    parseInt(form.totalPremium)    || 0,
      premiumTarget:   parseInt(form.premiumTarget)   || 0,
      mcaStatus: form.designation === 'MCA' ? (form.mcaStatus || 'Active') : 'N/A',
    };
    if (isEdit) updateAgent(data);
    else        addAgent(data);
    onClose();
  };

  const Field = ({ label, k, type = 'text', ...rest }) => (
    <div>
      <label className="label">{label}</label>
      <input
        type={type}
        className="input"
        value={form[k] ?? ''}
        onChange={e => set(k, e.target.value)}
        {...rest}
      />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Full Name *" k="name" required placeholder="e.g. Rajesh Kumar" />
        <Field label="Agency Code *" k="code" required placeholder="e.g. RKS2341" />
        <Field label="Phone *" k="phone" required placeholder="10-digit mobile" />
        <Field label="Email" k="email" type="email" placeholder="agent@lic.co.in" />
        <div>
          <label className="label">Designation *</label>
          <select className="input" value={form.designation} onChange={e => set('designation', e.target.value)} required>
            {DESIGNATIONS.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <Field label="City" k="city" placeholder="e.g. Mumbai" />
        <Field label="Policies Target" k="policiesTarget" type="number" min={0} />
        <Field label="Policies Achieved" k="policiesAchieved" type="number" min={0} />
        <Field label="Premium Achieved (₹)" k="totalPremium" type="number" min={0} />
        <Field label="Premium Target (₹)" k="premiumTarget" type="number" min={0} />
        <Field label="Join Date" k="joinDate" type="date" />
        <div>
          <label className="label">Club</label>
          <input className="input" value={form.club} onChange={e => set('club', e.target.value)} placeholder="e.g. Platinum Club" />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
        <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
        <button type="submit" className="btn-primary">
          {isEdit ? 'Update Agent' : 'Add Agent'}
        </button>
      </div>
    </form>
  );
}
