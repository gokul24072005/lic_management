import React, { useState } from 'react';
import { useApp, formatINR } from '../context/AppContext';
import { Briefcase, Users, Plus } from 'lucide-react';
import KanbanBoard from '../components/deals/KanbanBoard';
import ContactsTab from '../components/deals/ContactsTab';
import Modal from '../components/ui/Modal';
import { POLICY_PLANS, DEAL_STAGES } from '../data/mockData';

function NewDealForm({ onClose }) {
  const { agents, addDeal } = useApp();
  const [form, setForm] = useState({
    contactName: '', plan: 'Endowment', sumAssured: 500000,
    annualPremium: 27500, agentId: '',
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const agent = agents.find(a => a.id === form.agentId);
    addDeal({
      ...form,
      sumAssured: parseInt(form.sumAssured) || 0,
      annualPremium: parseInt(form.annualPremium) || 0,
      agentName: agent?.name || '',
      contactId: null,
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="label">Client / Contact Name *</label>
          <input className="input" required value={form.contactName} onChange={e => set('contactName', e.target.value)} placeholder="Full name" />
        </div>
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
            {agents.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Sum Assured (₹)</label>
          <input className="input" type="number" min={0} value={form.sumAssured} onChange={e => set('sumAssured', e.target.value)} />
        </div>
        <div>
          <label className="label">Annual Premium (₹)</label>
          <input className="input" type="number" min={0} value={form.annualPremium} onChange={e => set('annualPremium', e.target.value)} />
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
        <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
        <button type="submit" className="btn-primary"><Plus className="w-4 h-4" /> Create Deal</button>
      </div>
    </form>
  );
}

const TABS = [
  { id: 'pipeline', label: 'Deal Pipeline', Icon: Briefcase },
  { id: 'contacts', label: 'Contacts',      Icon: Users },
];

export default function Deals() {
  const { deals, contacts } = useApp();
  const [activeTab, setActiveTab] = useState('pipeline');
  const [showNewDeal, setShowNewDeal] = useState(false);

  const totalPremium = deals.reduce((s, d) => s + d.annualPremium, 0);
  const issuedCount  = deals.filter(d => d.stage === 'Policy Bond Issued').length;

  return (
    <div className="space-y-5">
      {/* Summary strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Deals',     val: deals.length,      color: 'from-[#1E3A8A] to-blue-700' },
          { label: 'Active',          val: deals.filter(d => d.stage !== 'Policy Bond Issued').length, color: 'from-purple-600 to-purple-700' },
          { label: 'Policies Issued', val: issuedCount,        color: 'from-emerald-600 to-emerald-700' },
          { label: 'Annual Premium',  val: formatINR(totalPremium), color: 'from-amber-500 to-amber-600' },
        ].map(({ label, val, color }) => (
          <div key={label} className={`bg-gradient-to-br ${color} rounded-xl p-4 text-white shadow-sm`}>
            <p className="text-lg font-bold leading-none">{val}</p>
            <p className="text-xs opacity-80 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Tab bar + action */}
      <div className="flex items-center justify-between">
        <div className="flex bg-gray-100 rounded-xl p-0.5 gap-0.5">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === id ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Icon className="w-4 h-4" />
              {label}
              {id === 'contacts' && (
                <span className="ml-1 bg-emerald-100 text-emerald-700 text-xs rounded-full px-1.5 py-0.5 font-bold">{contacts.length}</span>
              )}
            </button>
          ))}
        </div>
        {activeTab === 'pipeline' && (
          <button onClick={() => setShowNewDeal(true)} className="btn-primary">
            <Plus className="w-4 h-4" /> New Deal
          </button>
        )}
      </div>

      {/* Content */}
      {activeTab === 'pipeline' ? <KanbanBoard /> : <ContactsTab />}

      {/* New Deal Modal */}
      <Modal isOpen={showNewDeal} onClose={() => setShowNewDeal(false)} title="Create New Deal" size="md">
        <NewDealForm onClose={() => setShowNewDeal(false)} />
      </Modal>
    </div>
  );
}
