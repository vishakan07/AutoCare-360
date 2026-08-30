import React from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  Car,
  Bell,
  RotateCcw,
  User,
  Wrench,
  Shield,
  Briefcase,
  Layers,
  Plus,
  LogOut,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const {
    role,
    setRole,
    customers,
    activeCustomerId,
    setActiveCustomerId,
    technicians,
    activeTechnicianId,
    setActiveTechnicianId,
    notifications,
    resetDemoData,
  } = useApp();

  const navigate = useNavigate();
  const location = useLocation();

  const customerNotifications = notifications.filter(
    (n) => n.customerId === activeCustomerId && !n.read
  );

  const activeCustomer = customers.find((c) => c.id === activeCustomerId) || customers[0];
  const activeTechnician = technicians.find((t) => t.id === activeTechnicianId) || technicians[0];

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    if (newRole === 'CUSTOMER') navigate('/customer');
    else if (newRole === 'SERVICE_ADVISOR') navigate('/advisor');
    else if (newRole === 'TECHNICIAN') navigate('/technician');
    else if (newRole === 'ADMIN') navigate('/admin');
  };

  const getRoleTitle = () => {
    switch (role) {
      case 'CUSTOMER':
        return 'Customer Portal';
      case 'SERVICE_ADVISOR':
        return 'Advisor Control Center';
      case 'TECHNICIAN':
        return 'Technician Workstation';
      case 'ADMIN':
        return 'Operations Dashboard';
    }
  };

  return (
    <header className="sticky top-0 z-40 h-14 bg-white border-b border-slate-200 text-slate-800 shadow-2xs">
      <div className="px-3 sm:px-4 lg:px-6 h-full flex items-center justify-between gap-3">
        {/* Left: Mobile Menu Toggle & Breadcrumb / Current View Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-1.5 rounded text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle menu"
          >
            <Layers className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5">
            <h1 className="text-sm sm:text-base font-bold text-slate-800 tracking-tight">
              {getRoleTitle()}
            </h1>
            <span className="hidden sm:inline-block px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
              Live Hub
            </span>
          </div>
        </div>

        {/* Center: High-Density Role Switcher */}
        <div className="flex items-center gap-1 bg-slate-100/90 p-0.5 rounded-lg border border-slate-200/80">
          <button
            onClick={() => handleRoleChange('CUSTOMER')}
            title="Customer View"
            className={`px-2.5 py-1 text-xs rounded font-medium transition-all ${
              role === 'CUSTOMER'
                ? 'bg-blue-600 text-white font-bold shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <span className="hidden sm:inline">Customer</span>
            <span className="sm:hidden">Cust</span>
          </button>
          <button
            onClick={() => handleRoleChange('SERVICE_ADVISOR')}
            title="Service Advisor View"
            className={`px-2.5 py-1 text-xs rounded font-medium transition-all ${
              role === 'SERVICE_ADVISOR'
                ? 'bg-indigo-600 text-white font-bold shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <span className="hidden sm:inline">Advisor</span>
            <span className="sm:hidden">Adv</span>
          </button>
          <button
            onClick={() => handleRoleChange('TECHNICIAN')}
            title="Technician Bay View"
            className={`px-2.5 py-1 text-xs rounded font-medium transition-all ${
              role === 'TECHNICIAN'
                ? 'bg-amber-600 text-white font-bold shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <span className="hidden sm:inline">Technician</span>
            <span className="sm:hidden">Tech</span>
          </button>
          <button
            onClick={() => handleRoleChange('ADMIN')}
            title="Admin Management View"
            className={`px-2.5 py-1 text-xs rounded font-medium transition-all ${
              role === 'ADMIN'
                ? 'bg-purple-600 text-white font-bold shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <span className="hidden sm:inline">Admin</span>
            <span className="sm:hidden">Adm</span>
          </button>
        </div>

        {/* Right: Quick Action, Persona Selector, Notifications & Reset */}
        <div className="flex items-center gap-2">
          {/* Quick create action button */}
          {role === 'CUSTOMER' && (
            <button
              onClick={() => navigate('/customer/book-service')}
              className="hidden md:flex items-center gap-1 bg-blue-600 text-white text-xs px-3 py-1.5 rounded font-bold hover:bg-blue-700 transition-colors shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Book Service</span>
            </button>
          )}

          {role === 'SERVICE_ADVISOR' && (
            <button
              onClick={() => navigate('/customer/book-service')}
              className="hidden md:flex items-center gap-1 bg-blue-600 text-white text-xs px-3 py-1.5 rounded font-bold hover:bg-blue-700 transition-colors shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Intake</span>
            </button>
          )}

          <div className="h-6 w-px bg-slate-200 mx-0.5 hidden sm:block"></div>

          {/* Active persona selector based on role */}
          {role === 'CUSTOMER' && (
            <div className="hidden xl:flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400">Cust:</span>
              <select
                value={activeCustomerId}
                onChange={(e) => setActiveCustomerId(e.target.value)}
                className="bg-transparent text-xs text-slate-800 font-semibold focus:outline-none cursor-pointer"
              >
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.id})
                  </option>
                ))}
              </select>
            </div>
          )}

          {role === 'TECHNICIAN' && (
            <div className="hidden xl:flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400">Tech:</span>
              <select
                value={activeTechnicianId}
                onChange={(e) => setActiveTechnicianId(e.target.value)}
                className="bg-transparent text-xs text-slate-800 font-semibold focus:outline-none cursor-pointer"
              >
                {technicians.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.availability})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Notifications Button */}
          <button
            onClick={() => navigate('/customer/notifications')}
            className="relative p-1.5 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {customerNotifications.length > 0 && (
              <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {customerNotifications.length}
              </span>
            )}
          </button>

          {/* Reset Demo Data Button */}
          <button
            onClick={resetDemoData}
            className="flex items-center gap-1 p-1.5 sm:px-2 sm:py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 rounded text-xs font-medium border border-slate-200 transition-colors"
            title="Reset demo data"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline text-[11px]">Reset</span>
          </button>

          {/* Switch User / Sign Out Button */}
          <button
            onClick={() => navigate('/login')}
            className="flex items-center gap-1 p-1.5 sm:px-2 sm:py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded text-xs font-medium border border-rose-200 transition-colors"
            title="Switch User Role / Sign In"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden md:inline text-[11px] font-bold">Switch</span>
          </button>

          {/* User badge */}
          <div
            onClick={() => navigate('/login')}
            title="Click to switch role or view login requirement"
            className="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-700 cursor-pointer text-white flex items-center justify-center text-xs font-bold shrink-0 transition-transform active:scale-95"
          >
            {role === 'CUSTOMER'
              ? activeCustomer.name.charAt(0)
              : role === 'TECHNICIAN'
              ? activeTechnician.name.charAt(0)
              : role === 'SERVICE_ADVISOR'
              ? 'AK'
              : 'AD'}
          </div>
        </div>
      </div>
    </header>
  );
};

