import React from 'react';
import { X, Phone, Mail, MapPin, Calendar, Target, TrendingUp, Award } from 'lucide-react';
import { useApp, formatINR, formatDate } from '../../context/AppContext';
import Badge from '../ui/Badge';
import ProgressBar from '../ui/ProgressBar';

export default function AgentDrawer({ agent, onClose }) {
  const { leads, deals } = useApp();
  if (!agent) return null;

  const agentLeads = leads.filter(l => l.assignedAgent === agent.id);
  const agentDeals = deals.filter(d => d.agentId === agent.id);
  const pct = Math.round((agent.policiesAchieved / agent.policiesTarget) * 100);
  const premPct = Math.round((agent.totalPremium / agent.premiumTarget) * 100);

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Drawer */}
      <div className="fixed right-0 top-0 z-50 h-full w-full max-w-lg bg-white shadow-2xl overflow-y-auto animate-slide-in">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-[#1E3A8A] to-[#2d4fa0] px-6 py-5">
          <button onClick={onClose} className="absolute top-4 right-4 text-blue-200 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
              {agent.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
            </div>
            <div>
              <h2 className="text-white font-bold text-lg leading-tight">{agent.name}</h2>
              <p className="text-blue-200 text-sm">{agent.code} · {agent.city}</p>
              <div className="mt-1.5 flex gap-2">
                <Badge label={agent.designation} />
                {agent.designation === 'MCA' && <Badge label={agent.mcaStatus} />}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Contact Info */}
          <section>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Contact</h3>
            <div className="grid grid-cols-1 gap-2">
              {[
                { Icon: Phone, label: agent.phone },
                { Icon: Mail,  label: agent.email },
                { Icon: MapPin,label: agent.city },
                { Icon: Calendar, label: `Joined ${formatDate(agent.joinDate)}` },
                { Icon: Award, label: agent.club },
              ].map(({ Icon, label }, i) => label && label !== '-' && (
                <div key={i} className="flex items-center gap-3 text-sm text-gray-700">
                  <Icon className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Performance */}
          <section>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Performance</h3>
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-[#1E3A8A]" />
                    <span className="text-sm font-semibold text-gray-700">Policies</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{agent.policiesAchieved} / {agent.policiesTarget}</span>
                </div>
                <ProgressBar value={agent.policiesAchieved} max={agent.policiesTarget} showLabel={false} />
                <p className="text-right text-xs text-gray-400 mt-1">{pct}% achieved</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-semibold text-gray-700">Premium</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{formatINR(agent.totalPremium)}</span>
                </div>
                <ProgressBar value={agent.totalPremium} max={agent.premiumTarget} showLabel={false} />
                <p className="text-right text-xs text-gray-400 mt-1">Target: {formatINR(agent.premiumTarget)}</p>
              </div>
            </div>
          </section>

          {/* Monthly breakdown */}
          {agent.monthlyBreakdown?.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Monthly Breakdown</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr>
                      <th className="table-th rounded-tl-lg">Month</th>
                      <th className="table-th">Policies</th>
                      <th className="table-th rounded-tr-lg">Premium</th>
                    </tr>
                  </thead>
                  <tbody>
                    {agent.monthlyBreakdown.map((m, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="table-td font-medium">{m.month}</td>
                        <td className="table-td">{m.policies}</td>
                        <td className="table-td">{formatINR(m.premium)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Assigned Leads */}
          <section>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Assigned Leads ({agentLeads.length})
            </h3>
            {agentLeads.length === 0
              ? <p className="text-sm text-gray-400">No leads assigned.</p>
              : (
                <div className="space-y-2">
                  {agentLeads.map(lead => (
                    <div key={lead.id} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
                      <div>
                        <p className="text-sm font-medium text-gray-800">{lead.name}</p>
                        <p className="text-xs text-gray-400">{lead.plan}</p>
                      </div>
                      <Badge label={lead.status} />
                    </div>
                  ))}
                </div>
              )
            }
          </section>

          {/* Active Deals */}
          <section>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Active Deals ({agentDeals.length})
            </h3>
            {agentDeals.length === 0
              ? <p className="text-sm text-gray-400">No deals yet.</p>
              : (
                <div className="space-y-2">
                  {agentDeals.map(deal => (
                    <div key={deal.id} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
                      <div>
                        <p className="text-sm font-medium text-gray-800">{deal.contactName}</p>
                        <p className="text-xs text-gray-400">{deal.plan} · {formatINR(deal.annualPremium)}/yr</p>
                      </div>
                      <Badge label={deal.stage} />
                    </div>
                  ))}
                </div>
              )
            }
          </section>
        </div>
      </div>
    </>
  );
}
