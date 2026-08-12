import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Users, UserCheck, Briefcase, Building2, X
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', label: 'Dashboard',   Icon: LayoutDashboard },
  { to: '/agents',    label: 'Agents',       Icon: Users },
  { to: '/leads',     label: 'Leads',        Icon: UserCheck },
  { to: '/deals',     label: 'Deals',        Icon: Briefcase },
];

function NavLinks({ onClose }) {
  return (
    <nav className="flex flex-col gap-1 mt-6">
      {navItems.map(({ to, label, Icon }) => (
        <NavLink
          key={to} to={to}
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          onClick={onClose}
        >
          <Icon className="w-5 h-5 flex-shrink-0" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

// ── Desktop Sidebar ────────────────────────────────────────────────────────────
export function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-gradient-to-b from-[#1E3A8A] to-[#172454] px-4 py-6 shadow-xl flex-shrink-0">
      <BrandLogo />
      <NavLinks />
      <div className="mt-auto pt-6 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-sm">
            BM
          </div>
          <div>
            <p className="text-white text-sm font-semibold">Branch Manager</p>
            <p className="text-blue-200 text-xs">Ram Kummar</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ── Mobile Drawer ──────────────────────────────────────────────────────────────
export function MobileDrawer({ isOpen, onClose }) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
      {/* Drawer */}
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-72 bg-gradient-to-b from-[#1E3A8A] to-[#172454] px-4 py-6 shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between mb-2">
          <BrandLogo />
          <button onClick={onClose} className="text-blue-200 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>
        <NavLinks onClose={onClose} />
        <div className="mt-auto pt-6 border-t border-white/10 absolute bottom-6 left-4 right-4">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-sm">
              BM
            </div>
            <div>
              <p className="text-white text-sm font-semibold">Branch Manager</p>
              <p className="text-blue-200 text-xs">Ram Kummar</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function BrandLogo() {
  return (
    <div className="flex items-center gap-3 px-2">
      <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center shadow-lg">
        <Building2 className="w-6 h-6 text-white" />
      </div>
      <div>
        <p className="text-white font-bold text-base leading-tight">LIC CRM</p>
        <p className="text-blue-200 text-xs">Branch Portal</p>
      </div>
    </div>
  );
}
