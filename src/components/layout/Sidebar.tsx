import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Car,
  HeartPulse,
  PlusCircle,
  FileText,
  Clock,
  History,
  Bell,
  UserCheck,
  Layers,
  Sparkles,
  Shield,
  Briefcase,
  Wrench,
  User,
  LogOut,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  to: string;
  label: string;
  icon: any;
  badge?: number;
  highlight?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const {
    role,
    serviceRequests,
    activeCustomerId,
    customers,
    activeTechnicianId,
    technicians,
    notifications,
  } = useApp();

  const customerUnreadNotifs = notifications.filter(
    (n) => n.customerId === activeCustomerId && !n.read
  ).length;

  const newRequestsCount = serviceRequests.filter((r) => r.status === 'NEW').length;
  const lightQueueCount = serviceRequests.filter(
    (r) => r.assignedQueue === 'LightVehicleQueue' && r.status !== 'COMPLETED'
  ).length;
  const heavyQueueCount = serviceRequests.filter(
    (r) => r.assignedQueue === 'HeavyVehicleQueue' && r.status !== 'COMPLETED'
  ).length;

  const activeCustomer = customers.find((c) => c.id === activeCustomerId) || customers[0];
  const activeTechnician = technicians.find((t) => t.id === activeTechnicianId) || technicians[0];

  const customerNavItems: NavItem[] = [
    { to: '/customer', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/customer/vehicles', label: 'My Vehicles', icon: Car },
    { to: '/customer/health', label: 'Health Center', icon: HeartPulse, highlight: true },
    { to: '/customer/book-service', label: 'Book Service', icon: PlusCircle },
    { to: '/customer/requests', label: 'Service Queue', icon: FileText },
    { to: '/customer/tracking', label: 'Live Tracking', icon: Clock },
    { to: '/customer/history', label: 'Service History', icon: History },
    {
      to: '/customer/notifications',
      label: 'Notifications',
      icon: Bell,
      badge: customerUnreadNotifs > 0 ? customerUnreadNotifs : undefined,
    },
  ];

  const advisorNavItems: NavItem[] = [
    { to: '/advisor', label: 'Advisor Command', icon: LayoutDashboard },
    {
      to: '/advisor/queue',
      label: 'Service Queue',
      icon: Layers,
      badge: newRequestsCount > 0 ? newRequestsCount : undefined,
    },
    { to: '/customer/vehicles', label: 'Vehicles Register', icon: Car },
    { to: '/customer/health', label: 'Health Diagnostics', icon: HeartPulse },
    { to: '/admin/technicians', label: 'Technician Roster', icon: UserCheck },
  ];

  const technicianNavItems: NavItem[] = [
    { to: '/technician', label: 'Bay Workstation', icon: LayoutDashboard },
    { to: '/customer/history', label: 'Completed Invoices', icon: History },
    { to: '/customer/health', label: 'Diagnostic Lookup', icon: HeartPulse },
  ];

  const adminNavItems: NavItem[] = [
    { to: '/admin', label: 'Operations Admin', icon: LayoutDashboard },
    { to: '/admin/technicians', label: 'Technicians Roster', icon: UserCheck },
    { to: '/advisor/queue', label: 'Global Service Queue', icon: Layers },
    { to: '/customer/history', label: 'Audit Log & History', icon: History },
  ];

  const getNavItems = () => {
    switch (role) {
      case 'CUSTOMER':
        return customerNavItems;
      case 'SERVICE_ADVISOR':
        return advisorNavItems;
      case 'TECHNICIAN':
        return technicianNavItems;
      case 'ADMIN':
        return adminNavItems;
      default:
        return customerNavItems;
    }
  };

  const navItems = getNavItems();

  const getUserDetails = () => {
    switch (role) {
      case 'CUSTOMER':
        return {
          name: activeCustomer.name,
          roleTitle: 'Verified Customer',
          avatarText: activeCustomer.name.substring(0, 2).toUpperCase(),
        };
      case 'SERVICE_ADVISOR':
        return {
          name: 'Arun Kumar',
          roleTitle: 'Senior Service Advisor',
          avatarText: 'AK',
        };
      case 'TECHNICIAN':
        return {
          name: activeTechnician.name,
          roleTitle: 'Master Technician',
          avatarText: activeTechnician.name.substring(0, 2).toUpperCase(),
        };
      case 'ADMIN':
        return {
          name: 'Operations Admin',
          roleTitle: 'System Superuser',
          avatarText: 'AD',
        };
    }
  };

  const user = getUserDetails();

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* High Density Sidebar Container */}
      <aside
        className={`fixed top-14 bottom-0 left-0 z-40 w-56 bg-[#0F172A] border-r border-slate-800 flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-3.5 border-b border-slate-700/50">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-blue-500 rounded flex items-center justify-center font-bold text-white text-xs shadow-xs">
              A
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white leading-none tracking-tight">
                AUTOCARE 360
              </span>
              <span className="text-[9px] text-slate-400 mt-1 uppercase tracking-widest font-semibold">
                Service Hub
              </span>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 py-3 text-xs font-medium overflow-y-auto space-y-0.5">
          <div className="px-3.5 mb-1.5 text-[10px] uppercase text-slate-400 tracking-wider font-bold">
            Main Operations
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={
                  item.to === '/customer' ||
                  item.to === '/advisor' ||
                  item.to === '/technician' ||
                  item.to === '/admin'
                }
                onClick={() => onClose()}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-1.5 text-xs transition-colors ${
                    isActive
                      ? 'bg-blue-600/15 text-blue-400 border-r-4 border-blue-500 font-semibold'
                      : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                  }`
                }
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 shrink-0 opacity-80" />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-blue-600 text-white font-mono">
                    {item.badge}
                  </span>
                )}
                {item.highlight && !item.badge && (
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                )}
              </NavLink>
            );
          })}

          <div className="px-3.5 mt-4 mb-1.5 text-[10px] uppercase text-slate-400 tracking-wider font-bold">
            Live Queue Status
          </div>
          <div className="px-3.5 space-y-1 text-[11px]">
            <div className="flex items-center justify-between py-1 px-2 rounded bg-slate-800/50 text-slate-400 border border-slate-700/40">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                Light Vehicles
              </span>
              <span className="font-mono font-bold text-white text-[10px]">{lightQueueCount}</span>
            </div>
            <div className="flex items-center justify-between py-1 px-2 rounded bg-slate-800/50 text-slate-400 border border-slate-700/40">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                Heavy Vehicles
              </span>
              <span className="font-mono font-bold text-white text-[10px]">{heavyQueueCount}</span>
            </div>
          </div>
        </nav>

        {/* High Density User Profile Footer Widget */}
        <div className="p-3 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between gap-2">
          <div
            onClick={() => {
              onClose();
              navigate('/login');
            }}
            className="flex items-center gap-2.5 min-w-0 flex-1 cursor-pointer hover:opacity-90 transition-opacity"
            title="Click to Switch User / View Login Gateway"
          >
            <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center text-xs text-white font-bold shrink-0">
              {user.avatarText}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white leading-tight truncate">{user.name}</p>
              <p className="text-[10px] text-slate-400 leading-tight truncate">{user.roleTitle}</p>
            </div>
          </div>

          <button
            onClick={() => {
              onClose();
              navigate('/login');
            }}
            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
            title="Switch User Role / Log In"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>
    </>
  );
};

