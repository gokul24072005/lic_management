import React, { useState, useMemo } from 'react';
import { useApp, formatINR } from '../context/AppContext';
import { Search, Plus, ArrowRightLeft, Edit2, Trash2, Phone, ChevronRight } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import LeadForm from '../components/leads/LeadForm';
import ConvertModal from '../components/leads/ConvertModal';

const STATUS_FILTERS = ['All', 'New', 'Interested', 'In-Progress', 'Converted'];

// ── Mobile card for a single lead ─────────────────────────────────────────────
function LeadCard({ lead, agentName, onConvert, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
      {/* Row 1 – avatar + name + status */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm flex-shrink-0">
            {lead.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
          </div>
          <div className="min-w-0">
            <p className="font-bold text-gray-900 text-sm leading-tight truncate">{lead.name}</p>
            <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
              <Phone className="w-3 h-3 flex-shrink-0" />
              <span>{lead.phone}</span>
            </div>
          </div>
        </div>
        <Badge label={lead.status} />
      </div>

      {/* Row 2 – plan + sum assured */}
      <div className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
        <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded-lg">{lead.plan}</span>
        <span className="text-sm font-bold text-gray-800">{formatINR(lead.sumAssured)}</span>
      </div>

      {/* Row 3 – source + agent */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>📍 {lead.source}</span>
        <span>👤 {agentName}</span>
      </div>

      {/* Row 4 – actions */}
      <div className="flex items-center gap-2 pt-1 border-t border-gray-50">
        {lead.status !== 'Converted' ? (
          <button
            onClick={() => onConvert(lead)}
            className="flex-1 flex items-center justify-center gap-1.5 bg-[#1E3A8A] hover:bg-blue-900 text-white text-xs font-bold py-2.5 rounded-xl transition-colors"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" /> Convert to Deal
          </button>
        ) : (
          <div className="flex-1 text-center text-xs font-semibold text-green-600 bg-green-50 py-2.5 rounded-xl">
            ✅ Converted
          </div>
        )}
        <button
          onClick={() => onEdit(lead)}
          className="p-2.5 rounded-xl bg-amber-50 text-amber-500 hover:bg-amber-100 transition-colors"
        >
          <Edit2 className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(lead.id)}
          className="p-2.5 rounded-xl bg-red-50 text-red-400 hover:bg-red-100 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function Leads() {
  const { leads, agents, deleteLead } = useApp();
  const [search,       setSearch]       = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showForm,     setShowForm]     = useState(false);
  const [editLead,     setEditLead]     = useState(null);
  const [convertLead,  setConvertLead]  = useState(null);

  const filtered = useMemo(() => {
    let list = leads;
    if (statusFilter !== 'All') list = list.filter(l => l.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(l =>
        l.name.toLowerCase().includes(q) ||
        l.phone.includes(q) ||
        l.plan.toLowerCase().includes(q)
      );
    }
    return list;
  }, [leads, search, statusFilter]);

  const openEdit = (lead) => { setEditLead(lead); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditLead(null); };

  const handleDelete = (id) => {
    if (window.confirm('Remove this lead?')) deleteLead(id);
  };

  const agentName = (agentId) => agents.find(a => a.id === agentId)?.name?.split(' ')[0] || '—';

  const statusCounts = STATUS_FILTERS.slice(1).reduce((acc, s) => {
    acc[s] = leads.filter(l => l.status === s).length;
    return acc;
  }, {});

  return (
    <div className="space-y-5">
      {/* Stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'New',         count: statusCounts['New'],         color: 'bg-blue-500' },
          { label: 'Interested',  count: statusCounts['Interested'],  color: 'bg-yellow-500' },
          { label: 'In-Progress', count: statusCounts['In-Progress'], color: 'bg-purple-500' },
          { label: 'Converted',   count: statusCounts['Converted'],   color: 'bg-green-500' },
        ].map(({ label, count, color }) => (
          <div key={label} className={`${color} rounded-xl p-3 text-white text-center shadow-sm`}>
            <p className="text-2xl font-bold">{count}</p>
            <p className="text-xs opacity-80">{label}</p>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative w-full sm:flex-1 sm:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search name, phone, plan…"
            className="input pl-9"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2 items-center w-full sm:w-auto">
          {/* Status filter pills – scrollable on tiny screens */}
          <div className="flex bg-gray-100 rounded-xl p-0.5 gap-0.5 overflow-x-auto flex-nowrap max-w-full">
            {STATUS_FILTERS.map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap flex-shrink-0 ${statusFilter === s ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            onClick={() => { setEditLead(null); setShowForm(true); }}
            className="btn-primary whitespace-nowrap"
          >
            <Plus className="w-4 h-4" /> Add Lead
          </button>
        </div>
      </div>

      {/* Count label */}
      <p className="text-xs text-gray-400">
        {filtered.length} lead{filtered.length !== 1 ? 's' : ''} · Tap "Convert" to create a Contact & Deal
      </p>

      {/* ── MOBILE: card list (hidden on lg+) ───────────────────────────────── */}
      <div className="lg:hidden space-y-3">
        {filtered.length === 0 && (
          <div className="card text-center py-12 text-gray-400 text-sm">
            No leads match your filters.
          </div>
        )}
        {filtered.map(lead => (
          <LeadCard
            key={lead.id}
            lead={lead}
            agentName={agentName(lead.assignedAgent)}
            onConvert={setConvertLead}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {/* ── DESKTOP: full table (hidden below lg, unchanged layout) ─────────── */}
      <div className="hidden lg:block card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="table-th rounded-tl-2xl">Prospect</th>
                <th className="table-th">Plan</th>
                <th className="table-th">Sum Assured</th>
                <th className="table-th">Source</th>
                <th className="table-th">Agent</th>
                <th className="table-th">Status</th>
                <th className="table-th rounded-tr-2xl">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-gray-400 text-sm">
                    No leads match your filters.
                  </td>
                </tr>
              )}
              {filtered.map(lead => (
                <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                  <td className="table-td">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs flex-shrink-0">
                        {lead.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{lead.name}</p>
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                          <Phone className="w-3 h-3" />
                          <span>{lead.phone}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="table-td">
                    <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2 py-1 rounded-lg">{lead.plan}</span>
                  </td>
                  <td className="table-td font-semibold text-gray-800">{formatINR(lead.sumAssured)}</td>
                  <td className="table-td text-gray-500 text-xs">{lead.source}</td>
                  <td className="table-td text-gray-600 text-sm">{agentName(lead.assignedAgent)}</td>
                  <td className="table-td"><Badge label={lead.status} /></td>
                  <td className="table-td">
                    <div className="flex gap-1">
                      {lead.status !== 'Converted' && (
                        <button
                          onClick={() => setConvertLead(lead)}
                          className="flex items-center gap-1 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-blue-800 px-2.5 py-1.5 rounded-lg transition-colors"
                        >
                          <ArrowRightLeft className="w-3 h-3" /> Convert
                        </button>
                      )}
                      <button onClick={() => openEdit(lead)} className="p-1.5 rounded-lg hover:bg-amber-50 text-amber-500 transition-colors">
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => handleDelete(lead.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-400 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Lead Modal */}
      <Modal isOpen={showForm} onClose={closeForm} title={editLead ? 'Edit Lead' : 'Add New Lead'} size="lg">
        <LeadForm lead={editLead} onClose={closeForm} />
      </Modal>

      {/* Convert Lead Modal */}
      <Modal
        isOpen={!!convertLead}
        onClose={() => setConvertLead(null)}
        title="Convert Lead to Contact & Deal"
        size="md"
      >
        {convertLead && (
          <ConvertModal lead={convertLead} onClose={() => setConvertLead(null)} />
        )}
      </Modal>
    </div>
  );
}
