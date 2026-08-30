import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { ToastContainer } from '../common/Toast';

export const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">
      <Header onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 lg:pl-56 flex flex-col min-w-0 overflow-y-auto">
          <div className="flex-1 p-3 sm:p-4 lg:p-5 max-w-[1600px] w-full mx-auto space-y-4">
            <Outlet />
          </div>
          <footer className="h-8 bg-slate-50 border-t border-slate-200 px-4 sm:px-6 flex items-center justify-between text-[10px] text-slate-500 shrink-0">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>System: <strong className="text-emerald-700 font-semibold uppercase">Online</strong></span>
              </span>
              <span className="hidden sm:inline">Engine Latency: <span className="font-mono font-medium text-slate-700">18ms</span></span>
              <span className="hidden md:inline">Queue Sync: <span className="font-mono font-medium text-slate-700">Real-time</span></span>
            </div>
            <div className="flex items-center gap-4 text-slate-400">
              <span>SLA Target: <strong className="text-slate-600 font-semibold">98.4%</strong></span>
              <span>AutoCare 360 Enterprise</span>
            </div>
          </footer>
        </main>
      </div>
      <ToastContainer />
    </div>
  );
};

