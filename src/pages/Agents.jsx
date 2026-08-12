import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Plus, LayoutGrid, Table2, List } from 'lucide-react';
import AgentCard from '../components/agents/AgentCard';
import AgentTable from '../components/agents/AgentTable';
import AgentDrawer from '../components/agents/AgentDrawer';
import AgentForm from '../components/agents/AgentForm';
import Modal from '../components/ui/Modal';

const FILTERS = ['All Agents', 'MCA Agents', 'Regular Agents'];
const VIEWS   = [
  { id: 'grid',  Icon: LayoutGrid, label: 'Grid' },
  { id: 'table', Icon: Table2,     label: 'Table' },
];

export default function Agents() {
  const { agents, deleteAgent } = useApp();
  const [search,    setSearch]    = useState('');
  const [filter,    setFilter]    = useState('All Agents');
  const [view,      setView]      = useState('grid');
  const [viewAgent, setViewAgent] = useState(null);
  const [editAgent, setEditAgent] = useState(null);
  const [showForm,  setShowForm]  = useState(false);

  const filtered = useMemo(() => {
    let list = agents;
    if (filter === 'MCA Agents')     list = list.filter(a => a.designation === 'MCA');
    if (filter === 'Regular Agents') list = list.filter(a => a.designation !== 'MCA');
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.code.toLowerCase().includes(q) ||
        a.phone.includes(q)
      );
    }
    return list;
  }, [agents, filter, search]);

  const openEdit = (agent) => { setEditAgent(agent); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditAgent(null); };

  const handleDelete = (id) => {
    if (window.confirm('Remove this agent?')) deleteAgent(id);
  };

  return (
    <div className="space-y-5">
      {/* Controls bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search name, code, phone…"
            className="input pl-9"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Filter pills */}
          <div className="flex bg-gray-100 rounded-xl p-0.5 gap-0.5">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${filter === f ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* View switcher */}
          <div className="flex bg-gray-100 rounded-xl p-0.5 gap-0.5">
            {VIEWS.map(({ id, Icon, label }) => (
              <button
                key={id}
                onClick={() => setView(id)}
                className={`p-2 rounded-lg transition-all ${view === id ? 'bg-white text-[#1E3A8A] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                title={label}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>

          {/* Add Agent */}
          <button onClick={() => { setEditAgent(null); setShowForm(true); }} className="btn-primary">
            <Plus className="w-4 h-4" /> Add Agent
          </button>
        </div>
      </div>

      {/* Count label */}
      <p className="text-sm text-gray-500">
        Showing <strong>{filtered.length}</strong> of {agents.length} agents
      </p>

      {/* Content */}
      {view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(agent => (
            <AgentCard
              key={agent.id}
              agent={agent}
              onView={setViewAgent}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-16 text-gray-400">
              No agents found.
            </div>
          )}
        </div>
      ) : (
        <AgentTable
          agents={filtered}
          onView={setViewAgent}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}

      {/* Agent Detail Drawer */}
      {viewAgent && (
        <AgentDrawer agent={viewAgent} onClose={() => setViewAgent(null)} />
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showForm}
        onClose={closeForm}
        title={editAgent ? 'Edit Agent' : 'Add New Agent'}
        size="lg"
      >
        <AgentForm agent={editAgent} onClose={closeForm} />
      </Modal>
    </div>
  );
}
