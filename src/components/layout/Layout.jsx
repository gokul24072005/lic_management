import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu, Bell, Building2 } from 'lucide-react';
import { Sidebar, MobileDrawer } from './Sidebar';
import ToastContainer from '../ui/ToastContainer';

const pageTitles = {
  '/dashboard': 'Executive Dashboard',
  '/agents':    'Agent Management',
  '/leads':     'Lead Management',
  '/deals':     'Deals & Contacts',
};

export default function Layout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'LIC CRM';

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Desktop sidebar */}
      <Sidebar />

      {/* Mobile drawer */}
      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-gray-100 shadow-sm">
          <div className="flex items-center justify-between px-4 lg:px-8 h-16">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
              {/* Mobile logo */}
              <div className="flex lg:hidden items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#1E3A8A] flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-white" />
                </div>
              </div>
              <h1 className="text-lg font-bold text-gray-900 hidden sm:block">{title}</h1>
            </div>

            <div className="flex items-center gap-3">
              <button className="relative p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full" />
              </button>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#1E3A8A] flex items-center justify-center text-white font-bold text-xs">
                  RK
                </div>
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-semibold text-gray-800 leading-none">Ram Kummar</p>
                  <p className="text-xs text-gray-400">Branch Manager</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 px-4 lg:px-8 py-6">
          <Outlet />
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
