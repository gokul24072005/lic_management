import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { initialAgents, initialLeads, initialContacts, initialDeals } from '../data/mockData';

// ── Helpers ───────────────────────────────────────────────────────────────────
export const formatINR = (amount) => {
  if (!amount && amount !== 0) return '—';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

// ── State shape ───────────────────────────────────────────────────────────────
const LS_KEY = 'lic_crm_state';

function loadFromLS() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

const defaultState = {
  agents:   initialAgents,
  leads:    initialLeads,
  contacts: initialContacts,
  deals:    initialDeals,
  toasts:   [],
};

// ── Reducer ───────────────────────────────────────────────────────────────────
let toastIdCounter = 1;

function reducer(state, action) {
  switch (action.type) {
    // Agents
    case 'ADD_AGENT':
      return { ...state, agents: [...state.agents, action.payload] };
    case 'UPDATE_AGENT':
      return { ...state, agents: state.agents.map(a => a.id === action.payload.id ? { ...a, ...action.payload } : a) };
    case 'DELETE_AGENT':
      return { ...state, agents: state.agents.filter(a => a.id !== action.payload) };

    // Leads
    case 'ADD_LEAD':
      return { ...state, leads: [...state.leads, action.payload] };
    case 'UPDATE_LEAD':
      return { ...state, leads: state.leads.map(l => l.id === action.payload.id ? { ...l, ...action.payload } : l) };
    case 'DELETE_LEAD':
      return { ...state, leads: state.leads.filter(l => l.id !== action.payload) };

    // Convert Lead → Contact + Deal
    case 'CONVERT_LEAD': {
      const { leadId, contact, deal } = action.payload;
      const updatedLeads = state.leads.map(l =>
        l.id === leadId ? { ...l, status: 'Converted' } : l
      );
      return {
        ...state,
        leads:    updatedLeads,
        contacts: [...state.contacts, contact],
        deals:    [...state.deals, deal],
      };
    }

    // Contacts
    case 'ADD_CONTACT':
      return { ...state, contacts: [...state.contacts, action.payload] };

    // Deals
    case 'ADD_DEAL':
      return { ...state, deals: [...state.deals, action.payload] };
    case 'UPDATE_DEAL':
      return { ...state, deals: state.deals.map(d => d.id === action.payload.id ? { ...d, ...action.payload } : d) };
    case 'DELETE_DEAL':
      return { ...state, deals: state.deals.filter(d => d.id !== action.payload) };

    // Toasts
    case 'ADD_TOAST': {
      const id = toastIdCounter++;
      return { ...state, toasts: [...state.toasts, { id, ...action.payload }] };
    }
    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter(t => t.id !== action.payload) };

    default:
      return state;
  }
}

// ── Context ───────────────────────────────────────────────────────────────────
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { ...defaultState, ...(loadFromLS() || {}), toasts: [] });

  // Persist to localStorage (exclude toasts)
  useEffect(() => {
    const { toasts, ...persistent } = state;
    localStorage.setItem(LS_KEY, JSON.stringify(persistent));
  }, [state]);

  // Toast helper
  const toast = useCallback((message, type = 'success') => {
    dispatch({ type: 'ADD_TOAST', payload: { message, type } });
  }, []);

  // ID generators
  const newId = (prefix, list) => {
    const nums = list.map(i => parseInt(i.id.replace(prefix, ''), 10)).filter(Boolean);
    const max  = nums.length ? Math.max(...nums) : 0;
    return `${prefix}${String(max + 1).padStart(3, '0')}`;
  };

  const addAgent = useCallback((data) => {
    const id = newId('A', state.agents);
    dispatch({ type: 'ADD_AGENT', payload: { ...data, id } });
    toast('Agent added successfully!');
  }, [state.agents, toast]);

  const updateAgent = useCallback((data) => {
    dispatch({ type: 'UPDATE_AGENT', payload: data });
    toast('Agent updated successfully!');
  }, [toast]);

  const deleteAgent = useCallback((id) => {
    dispatch({ type: 'DELETE_AGENT', payload: id });
    toast('Agent removed.', 'info');
  }, [toast]);

  const addLead = useCallback((data) => {
    const id = newId('L', state.leads);
    dispatch({ type: 'ADD_LEAD', payload: { ...data, id, status: data.status || 'New' } });
    toast('Lead added successfully!');
  }, [state.leads, toast]);

  const updateLead = useCallback((data) => {
    dispatch({ type: 'UPDATE_LEAD', payload: data });
    toast('Lead updated!');
  }, [toast]);

  const deleteLead = useCallback((id) => {
    dispatch({ type: 'DELETE_LEAD', payload: id });
    toast('Lead removed.', 'info');
  }, [toast]);

  const convertLead = useCallback((leadId, formData) => {
    const cId = newId('C', state.contacts);
    const dId = newId('D', state.deals);
    const lead = state.leads.find(l => l.id === leadId);
    const agent = state.agents.find(a => a.id === formData.agentId);
    const contact = {
      id: cId, leadId,
      name: lead.name, phone: lead.phone, email: lead.email,
      plan: formData.plan, sumAssured: formData.sumAssured,
      annualPremium: formData.annualPremium,
      agentId: formData.agentId,
      convertedDate: new Date().toISOString().split('T')[0],
      address: '',
    };
    const deal = {
      id: dId, contactId: cId, contactName: lead.name,
      plan: formData.plan, sumAssured: formData.sumAssured,
      annualPremium: formData.annualPremium,
      agentId: formData.agentId, agentName: agent?.name || '',
      stage: 'Proposal Submitted',
      createdDate: new Date().toISOString().split('T')[0],
      updatedDate: new Date().toISOString().split('T')[0],
    };
    dispatch({ type: 'CONVERT_LEAD', payload: { leadId, contact, deal } });
    toast('Lead converted to Contact & Deal! 🎉', 'success');
  }, [state.leads, state.contacts, state.deals, state.agents, toast]);

  const updateDeal = useCallback((data) => {
    dispatch({ type: 'UPDATE_DEAL', payload: { ...data, updatedDate: new Date().toISOString().split('T')[0] } });
    toast(`Deal moved to "${data.stage}"`, 'success');
  }, [toast]);

  const deleteDeal = useCallback((id) => {
    dispatch({ type: 'DELETE_DEAL', payload: id });
    toast('Deal removed.', 'info');
  }, [toast]);

  const removeToast = useCallback((id) => {
    dispatch({ type: 'REMOVE_TOAST', payload: id });
  }, []);

  const addDeal = useCallback((data) => {
    const id = newId('D', state.deals);
    dispatch({ type: 'ADD_DEAL', payload: { ...data, id, stage: 'Proposal Submitted', createdDate: new Date().toISOString().split('T')[0], updatedDate: new Date().toISOString().split('T')[0] } });
    toast('Deal created!');
  }, [state.deals, toast]);

  const value = {
    ...state,
    addAgent, updateAgent, deleteAgent,
    addLead,  updateLead,  deleteLead,  convertLead,
    addDeal,  updateDeal,  deleteDeal,
    removeToast, toast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
