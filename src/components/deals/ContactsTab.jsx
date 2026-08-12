import React from 'react';
import { useApp, formatINR, formatDate } from '../../context/AppContext';
import { Phone, Mail, Calendar, User } from 'lucide-react';

// ── Mobile card for one contact ───────────────────────────────────────────────
function ContactCard({ contact, agent }) {
  const initials = contact.name.split(' ').map(n => n[0]).slice(0, 2).join('');
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm flex-shrink-0">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="font-bold text-gray-900 text-sm leading-tight">{contact.name}</p>
          {contact.email && (
            <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5 truncate">
              <Mail className="w-3 h-3 flex-shrink-0" />
              <span className="truncate">{contact.email}</span>
            </div>
          )}
        </div>
      </div>

      {/* Policy info */}
      <div className="bg-blue-50 rounded-xl p-3 flex items-center justify-between">
        <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg">{contact.plan}</span>
        <div className="text-right">
          <p className="text-xs text-gray-500 leading-none">Sum Assured</p>
          <p className="text-sm font-bold text-gray-900">{formatINR(contact.sumAssured)}</p>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-amber-50 rounded-xl p-2.5">
          <p className="text-gray-400 mb-0.5">Annual Premium</p>
          <p className="font-bold text-amber-700">{formatINR(contact.annualPremium)}</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-2.5">
          <p className="text-gray-400 mb-0.5">Agent</p>
          <p className="font-semibold text-gray-700 truncate">{agent?.name?.split(' ')[0] || '—'}</p>
        </div>
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between text-xs text-gray-400 pt-1 border-t border-gray-50">
        <div className="flex items-center gap-1">
          <Phone className="w-3 h-3" />
          <span>{contact.phone}</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          <span>Converted {formatDate(contact.convertedDate)}</span>
        </div>
      </div>
    </div>
  );
}

export default function ContactsTab() {
  const { contacts, agents } = useApp();

  if (contacts.length === 0) {
    return (
      <div className="card text-center py-16">
        <p className="text-gray-400 font-medium">No contacts yet. Convert leads to create contacts.</p>
      </div>
    );
  }

  return (
    <>
      {/* ── MOBILE: card list (hidden on lg+) ──────────────────────────────── */}
      <div className="lg:hidden space-y-3">
        {contacts.map(contact => {
          const agent = agents.find(a => a.id === contact.agentId);
          return <ContactCard key={contact.id} contact={contact} agent={agent} />;
        })}
      </div>

      {/* ── DESKTOP: full table (hidden below lg, unchanged) ───────────────── */}
      <div className="hidden lg:block card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="table-th rounded-tl-2xl">Contact</th>
                <th className="table-th">Phone</th>
                <th className="table-th">Policy Plan</th>
                <th className="table-th">Sum Assured</th>
                <th className="table-th">Annual Premium</th>
                <th className="table-th">Agent</th>
                <th className="table-th rounded-tr-2xl">Converted On</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map(contact => {
                const agent = agents.find(a => a.id === contact.agentId);
                return (
                  <tr key={contact.id} className="hover:bg-gray-50 transition-colors">
                    <td className="table-td">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs flex-shrink-0">
                          {contact.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{contact.name}</p>
                          <p className="text-xs text-gray-400">{contact.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="table-td text-gray-600">{contact.phone}</td>
                    <td className="table-td">
                      <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-lg">{contact.plan}</span>
                    </td>
                    <td className="table-td font-semibold text-gray-800">{formatINR(contact.sumAssured)}</td>
                    <td className="table-td font-bold text-amber-600">{formatINR(contact.annualPremium)}</td>
                    <td className="table-td text-gray-600">{agent?.name || '—'}</td>
                    <td className="table-td text-gray-500">{formatDate(contact.convertedDate)}</td>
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
