import React from 'react';
import { useApp, formatINR } from '../context/AppContext';
import { Users, UserCheck, Briefcase, TrendingUp, Star } from 'lucide-react';
import KPICard from '../components/ui/KPICard';
import MCAProgress from '../components/dashboard/MCAProgress';
import PipelineBreakdown from '../components/dashboard/PipelineBreakdown';
import TopAgents from '../components/dashboard/TopAgents';

export default function Dashboard() {
  const { agents, leads, deals } = useApp();

  const mcaCount     = agents.filter(a => a.designation === 'MCA').length;
  const regularCount = agents.length - mcaCount;
  const activeDeals  = deals.filter(d => d.stage !== 'Policy Bond Issued').length;
  const pipeline     = deals.reduce((s, d) => s + d.annualPremium, 0);
  const convertedLeads = leads.filter(l => l.status === 'Converted').length;

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-[#1E3A8A] to-[#2d4fa0] rounded-2xl px-4 sm:px-6 py-4 sm:py-5 text-white shadow-lg">
        <h2 className="text-lg sm:text-xl font-bold">Welcome back, Ram Kummar! 👋</h2>
        <p className="text-blue-200 text-xs sm:text-sm mt-1 leading-snug">
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          <span className="hidden sm:inline">&nbsp;· LIC Branch Management Portal</span>
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        <KPICard
          title="Total Agents"
          value={agents.length}
          subtitle={`${mcaCount} MCA · ${regularCount} Regular`}
          icon={Users}
          iconBg="bg-blue-100 text-[#1E3A8A]"
          trend={8}
          trendLabel="vs last quarter"
        />
        <KPICard
          title="Total Leads"
          value={leads.length}
          subtitle={`${convertedLeads} converted · ${leads.filter(l => l.status === 'New').length} new`}
          icon={UserCheck}
          iconBg="bg-purple-100 text-purple-700"
          trend={12}
          trendLabel="vs last month"
        />
        <KPICard
          title="Active Deals"
          value={activeDeals}
          subtitle={`${deals.filter(d => d.stage === 'Policy Bond Issued').length} policies issued`}
          icon={Briefcase}
          iconBg="bg-amber-100 text-amber-700"
          trend={5}
          trendLabel="vs last month"
        />
        <KPICard
          title="Premium Pipeline"
          value={formatINR(pipeline)}
          subtitle="Total annual premium value"
          icon={TrendingUp}
          iconBg="bg-green-100 text-green-700"
          trend={18}
          trendLabel="vs last quarter"
        />
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MCAProgress />
        <PipelineBreakdown />
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TopAgents />
        </div>
        {/* Quick Stats */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-5 h-5 text-amber-500" />
            <h2 className="section-title">Quick Stats</h2>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Proposals Submitted', val: deals.filter(d => d.stage === 'Proposal Submitted').length, color: 'bg-blue-500' },
              { label: 'Under Medical Review', val: deals.filter(d => d.stage === 'Medical Verification').length, color: 'bg-orange-500' },
              { label: 'Premium Collected', val: deals.filter(d => d.stage === 'Premium Paid').length, color: 'bg-purple-500' },
              { label: 'Policies Issued', val: deals.filter(d => d.stage === 'Policy Bond Issued').length, color: 'bg-emerald-500' },
              { label: 'Leads in Pipeline', val: leads.filter(l => l.status !== 'Converted').length, color: 'bg-gray-400' },
            ].map(({ label, val, color }) => (
              <div key={label} className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
                  <span className="text-sm text-gray-600">{label}</span>
                </div>
                <span className="text-sm font-bold text-gray-900">{val}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-gray-100">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-gray-500">MCA Agents Active</span>
              <span className="text-sm font-bold text-[#1E3A8A]">
                {agents.filter(a => a.designation === 'MCA' && a.mcaStatus === 'Active').length} / {mcaCount}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
