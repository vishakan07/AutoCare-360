import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  Car,
  User,
  Briefcase,
  Wrench,
  Shield,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Phone,
  Lock,
  KeyRound,
  FileText,
  Clock,
  HeartPulse,
  ChevronRight,
  Info,
  Check,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const {
    setRole,
    customers,
    activeCustomerId,
    setActiveCustomerId,
    technicians,
    activeTechnicianId,
    setActiveTechnicianId,
    vehicles,
    serviceRequests,
    showToast,
  } = useApp();
  const navigate = useNavigate();

  // Selected persona tab: 'CUSTOMER' | 'SERVICE_ADVISOR' | 'TECHNICIAN' | 'ADMIN'
  const [selectedRole, setSelectedRole] = useState<UserRole>('CUSTOMER');
  
  // Custom form inputs
  const [phoneOrId, setPhoneOrId] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [customName, setCustomName] = useState('');
  const [loginMode, setLoginMode] = useState<'profile' | 'credential'>('profile');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Selected specific IDs
  const [tempCustomerId, setTempCustomerId] = useState(activeCustomerId || 'CUST-001');
  const [tempTechId, setTempTechId] = useState(activeTechnicianId || 'TECH-001');

  const selectedCustomer = customers.find((c) => c.id === tempCustomerId) || customers[0];
  const selectedTech = technicians.find((t) => t.id === tempTechId) || technicians[0];
  const customerVehicles = vehicles.filter((v) => v.customerId === selectedCustomer?.id);
  const customerRequests = serviceRequests.filter((r) => r.customerId === selectedCustomer?.id);
  const techJobs = serviceRequests.filter((r) => r.technicianId === selectedTech?.id && r.status !== 'COMPLETED');

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
  };

  const handleDirectLogin = (role: UserRole, targetRoute: string, customCustId?: string, customTechId?: string) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setRole(role);
      if (customCustId) setActiveCustomerId(customCustId);
      if (customTechId) setActiveTechnicianId(customTechId);
      
      const roleName = 
        role === 'CUSTOMER' ? 'Customer Portal' :
        role === 'SERVICE_ADVISOR' ? 'Advisor Control Center' :
        role === 'TECHNICIAN' ? 'Technician Workstation' : 'Operations Admin';

      showToast('success', 'Authentication Successful', `Welcome to AutoCare 360 ${roleName}`);
      setIsSubmitting(false);
      navigate(targetRoute);
    }, 250);
  };

  const handleCredentialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      let targetRoute = '/customer';
      if (selectedRole === 'CUSTOMER') {
        // If typed phone or id matches a customer
        const matched = customers.find(
          (c) => c.phone.includes(phoneOrId) || c.id.toLowerCase() === phoneOrId.toLowerCase()
        );
        if (matched) {
          setActiveCustomerId(matched.id);
        } else {
          setActiveCustomerId(tempCustomerId);
        }
        targetRoute = '/customer';
      } else if (selectedRole === 'SERVICE_ADVISOR') {
        targetRoute = '/advisor';
      } else if (selectedRole === 'TECHNICIAN') {
        const matchedTech = technicians.find(
          (t) => t.id.toLowerCase() === phoneOrId.toLowerCase() || t.phone.includes(phoneOrId)
        );
        if (matchedTech) {
          setActiveTechnicianId(matchedTech.id);
        } else {
          setActiveTechnicianId(tempTechId);
        }
        targetRoute = '/technician';
      } else if (selectedRole === 'ADMIN') {
        targetRoute = '/admin';
      }

      setRole(selectedRole);
      showToast('success', 'Logged In', `Authenticated as ${selectedRole.replace('_', ' ')}`);
      setIsSubmitting(false);
      navigate(targetRoute);
    }, 300);
  };

  const roleDefinitions = [
    {
      role: 'CUSTOMER' as UserRole,
      title: 'Vehicle Owner & Fleet Customer',
      shortTitle: 'Customer',
      tagline: 'Personal vehicles, commercial fleets, service booking & live tracker',
      requirement: 'For vehicle owners requiring repair booking, vehicle health diagnostics, estimate review & real-time tracking.',
      icon: User,
      route: '/customer',
      accentColor: 'blue',
      badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
      activeTabClass: 'bg-blue-600 text-white shadow-sm',
      cardBorder: 'border-blue-500 ring-2 ring-blue-500/20',
      permissions: [
        'Vehicle Health Index (Engine, Brakes, Battery, Oil)',
        'Book Scheduled & Urgent Repair Requests',
        'Interactive Estimate Approval with Parts Breakdown',
        'Live 5-Stage Workstation Milestone Tracking',
      ],
    },
    {
      role: 'SERVICE_ADVISOR' as UserRole,
      title: 'Service Advisor & Workshop Lead',
      shortTitle: 'Advisor',
      tagline: 'Intake triage, digital inspections, estimate builder & auto-match',
      requirement: 'For service advisors managing incoming queues, multi-point digital inspection checklists, itemizing labor/parts & assigning technicians.',
      icon: Briefcase,
      route: '/advisor',
      accentColor: 'indigo',
      badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      activeTabClass: 'bg-indigo-600 text-white shadow-sm',
      cardBorder: 'border-indigo-500 ring-2 ring-indigo-500/20',
      permissions: [
        'Queue Triage (Light vs Heavy Vehicle Routing)',
        'Multi-Point Digital Vehicle Inspection Checklist',
        'Dynamic Estimate Generator (Parts, Labor, Margins)',
        'Technician Scoring Algorithm & Auto-Assignment',
      ],
    },
    {
      role: 'TECHNICIAN' as UserRole,
      title: 'Specialist Bay Technician',
      shortTitle: 'Technician',
      tagline: 'Assigned job bay, mechanical checklist & quality handover',
      requirement: 'For service technicians executing assigned repair tickets, logging parts replacements, performing QA, and generating completion notices.',
      icon: Wrench,
      route: '/technician',
      accentColor: 'amber',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
      activeTabClass: 'bg-amber-600 text-white shadow-sm',
      cardBorder: 'border-amber-500 ring-2 ring-amber-500/20',
      permissions: [
        'Bay Workstation Queue & Job Ticket Details',
        '5-Stage Execution Checklist (Intake to QA)',
        'Parts Verification & Component Diagnostics',
        'Completion Notification & Automated Customer Invoicing',
      ],
    },
    {
      role: 'ADMIN' as UserRole,
      title: 'Operations Director & Admin',
      shortTitle: 'Operations Admin',
      tagline: 'SLA risk alerts, technician capacity & comprehensive audits',
      requirement: 'For workshop executives needing overall SLA monitoring, revenue analytics, technician workload balancing, and historic service logs.',
      icon: Shield,
      route: '/admin',
      accentColor: 'purple',
      badgeClass: 'bg-purple-100 text-purple-800 border-purple-200',
      activeTabClass: 'bg-purple-600 text-white shadow-sm',
      cardBorder: 'border-purple-500 ring-2 ring-purple-500/20',
      permissions: [
        'Real-time SLA Compliance & Breach Risk Monitor',
        'Workshop Revenue, Parts Margin & Ticket Volume',
        'Technician Capacity, Workload & Skill Matrix',
        'Unified Service History & Quality Audit Archive',
      ],
    },
  ];

  const currentRoleConfig = roleDefinitions.find((r) => r.role === selectedRole) || roleDefinitions[0];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between">
      {/* Top Bar */}
      <header className="px-4 sm:px-6 py-4 border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-md">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-white">
                  AUTOCARE 360
                </h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  Identity Gateway
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Role-Based Vehicle Health & Service Management System
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 hidden md:inline-flex items-center gap-1 bg-slate-800/80 px-2.5 py-1 rounded border border-slate-700">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              Live Workspace Sync
            </span>
          </div>
        </div>
      </header>

      {/* Main Login Canvas */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex-1 flex flex-col justify-center">
        {/* Intro Headline */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-2.5">
            <KeyRound className="w-3.5 h-3.5" />
            <span>Role-Based Portal Access</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Select Your Role & Requirement to Enter
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1.5 max-w-2xl mx-auto">
            Choose how you wish to interact with the automotive service workflow. Each role provides access tailored to specific requirements.
          </p>
        </div>

        {/* 4-Role Navigation Selector Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-6">
          {roleDefinitions.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedRole === item.role;
            return (
              <button
                key={item.role}
                id={`select-role-${item.role.toLowerCase()}`}
                type="button"
                onClick={() => handleRoleSelect(item.role)}
                className={`p-3 sm:p-4 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-800 border-blue-500 shadow-lg ring-2 ring-blue-500/20'
                    : 'bg-slate-800/60 border-slate-700/80 hover:bg-slate-800/90 hover:border-slate-600 text-slate-300'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-blue-500 rounded-bl" />
                )}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isSelected ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    {isSelected && (
                      <span className="text-[10px] font-bold text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded">
                        Active
                      </span>
                    )}
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-white leading-snug">
                    {item.shortTitle}
                  </h3>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">
                    {item.tagline}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-700/60 flex items-center justify-between text-[10px] text-slate-400 font-semibold">
                  <span>Open Portal</span>
                  <ChevronRight className={`w-3.5 h-3.5 ${isSelected ? 'text-blue-400' : 'text-slate-500'}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Role Interactive Authentication Box & Requirement Details */}
        <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 sm:p-6 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Column: Requirements & Feature Access (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${currentRoleConfig.badgeClass}`}>
                  {currentRoleConfig.shortTitle} Requirement Profile
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  Routes to: <code className="text-blue-400 font-bold">{currentRoleConfig.route}</code>
                </span>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <span>{currentRoleConfig.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                  {currentRoleConfig.requirement}
                </p>
              </div>

              {/* Functional permissions list */}
              <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-700/60 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  What you can do in this portal:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentRoleConfig.permissions.map((perm, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{perm}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Context Summary for selected persona */}
              {selectedRole === 'CUSTOMER' && selectedCustomer && (
                <div className="bg-blue-950/40 p-3.5 rounded-xl border border-blue-800/40 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="font-bold text-blue-300">
                      Active Customer: {selectedCustomer.name} ({selectedCustomer.id})
                    </p>
                    <p className="text-slate-400 text-[11px]">
                      {customerVehicles.length} Registered Vehicles • {customerRequests.length} Service Tickets
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {customerVehicles.map((v) => (
                      <span key={v.id} className="px-2 py-0.5 bg-blue-900/60 text-blue-200 rounded font-mono text-[10px] border border-blue-700/50">
                        {v.brand} {v.model} ({v.health.overallScore}%)
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedRole === 'TECHNICIAN' && selectedTech && (
                <div className="bg-amber-950/40 p-3.5 rounded-xl border border-amber-800/40 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="font-bold text-amber-300">
                      Active Tech: {selectedTech.name} ({selectedTech.id})
                    </p>
                    <p className="text-slate-400 text-[11px]">
                      Skills: {selectedTech.skills.join(', ')} • Active Bay Jobs: {techJobs.length}
                    </p>
                  </div>
                  <span className="px-2 py-0.5 bg-amber-900/60 text-amber-200 rounded font-mono text-[10px] border border-amber-700/50">
                    Rating: ★{selectedTech.rating} • {selectedTech.status}
                  </span>
                </div>
              )}

              {selectedRole === 'SERVICE_ADVISOR' && (
                <div className="bg-indigo-950/40 p-3.5 rounded-xl border border-indigo-800/40 text-xs flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="font-bold text-indigo-300">
                      Service Advisor: Sanjay Deshmukh (Lead Advisor)
                    </p>
                    <p className="text-slate-400 text-[11px]">
                      Intake Triage, Digital Checklists, Parts Matrix & Assignment Engine
                    </p>
                  </div>
                  <span className="px-2 py-0.5 bg-indigo-900/60 text-indigo-200 rounded font-mono text-[10px] border border-indigo-700/50">
                    Station ADV-01
                  </span>
                </div>
              )}

              {selectedRole === 'ADMIN' && (
                <div className="bg-purple-950/40 p-3.5 rounded-xl border border-purple-800/40 text-xs flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="font-bold text-purple-300">
                      Operations Director: System Superuser
                    </p>
                    <p className="text-slate-400 text-[11px]">
                      Global SLA Compliance, Workshop Capacity & Revenue Intelligence
                    </p>
                  </div>
                  <span className="px-2 py-0.5 bg-purple-900/60 text-purple-200 rounded font-mono text-[10px] border border-purple-700/50">
                    HQ Admin View
                  </span>
                </div>
              )}
            </div>

            {/* Right Column: Identity Verification & Login Entry (5 cols) */}
            <div className="lg:col-span-5 bg-slate-900 p-4 sm:p-5 rounded-xl border border-slate-700 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {selectedRole === 'CUSTOMER' ? 'Customer Sign In' : `${currentRoleConfig.shortTitle} Login`}
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    Select profile or use direct credentials
                  </p>
                </div>

                <div className="flex rounded-lg bg-slate-800 p-0.5 text-[10px] font-semibold border border-slate-700">
                  <button
                    type="button"
                    onClick={() => setLoginMode('profile')}
                    className={`px-2 py-1 rounded transition-colors ${
                      loginMode === 'profile' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Demo Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginMode('credential')}
                    className={`px-2 py-1 rounded transition-colors ${
                      loginMode === 'credential' ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Direct Login
                  </button>
                </div>
              </div>

              {loginMode === 'profile' ? (
                /* Profile Quick Select Form */
                <div className="space-y-3.5">
                  {selectedRole === 'CUSTOMER' && (
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-semibold text-slate-300">
                          Select Customer Profile:
                        </label>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {customers.length} registered users
                        </span>
                      </div>
                      <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
                        {customers.map((c) => {
                          const isCustActive = tempCustomerId === c.id;
                          const custVehs = vehicles.filter((v) => v.customerId === c.id);
                          return (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => setTempCustomerId(c.id)}
                              className={`w-full p-2.5 rounded-lg border text-left transition-all flex items-center justify-between ${
                                isCustActive
                                  ? 'bg-blue-900/30 border-blue-500 text-white ring-1 ring-blue-500'
                                  : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                              }`}
                            >
                              <div className="min-w-0 pr-2">
                                <p className="text-xs font-bold truncate leading-tight flex items-center gap-1.5">
                                  <span>{c.name}</span>
                                  <span className="text-[10px] font-mono text-slate-400 font-normal">({c.id})</span>
                                </p>
                                <p className="text-[10px] text-slate-400 truncate">{c.phone} • {c.address.split(',')[0]}</p>
                              </div>
                              <span className="text-[10px] font-mono font-semibold text-blue-400 bg-blue-950/60 px-1.5 py-0.5 rounded shrink-0">
                                {custVehs.length} {custVehs.length === 1 ? 'vehicle' : 'vehicles'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {selectedRole === 'TECHNICIAN' && (
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-semibold text-slate-300">
                          Select Specialist Technician:
                        </label>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {technicians.length} specialists
                        </span>
                      </div>
                      <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
                        {technicians.map((t) => {
                          const isTechActive = tempTechId === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => setTempTechId(t.id)}
                              className={`w-full p-2.5 rounded-lg border text-left transition-all flex items-center justify-between ${
                                isTechActive
                                  ? 'bg-amber-900/30 border-amber-500 text-white ring-1 ring-amber-500'
                                  : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                              }`}
                            >
                              <div className="min-w-0 pr-2">
                                <p className="text-xs font-bold truncate leading-tight">{t.name} ({t.id})</p>
                                <p className="text-[10px] text-slate-400 truncate">{t.skills.join(', ')}</p>
                              </div>
                              <span className="text-[10px] font-mono font-semibold text-amber-400 bg-amber-950/60 px-1.5 py-0.5 rounded shrink-0">
                                ★ {t.rating}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {selectedRole === 'SERVICE_ADVISOR' && (
                    <div className="p-3 bg-slate-800 rounded-lg border border-slate-700 text-xs text-slate-300 space-y-1">
                      <p className="font-bold text-white">Lead Service Advisor Account</p>
                      <p className="text-slate-400 text-[11px]">Intake ID: ADV-01 • संजय देशमुख (Sanjay Deshmukh)</p>
                      <p className="text-[10px] text-indigo-400 font-mono">Specialization: Diagnostic Triage & Heavy/Light Routing</p>
                    </div>
                  )}

                  {selectedRole === 'ADMIN' && (
                    <div className="p-3 bg-slate-800 rounded-lg border border-slate-700 text-xs text-slate-300 space-y-1">
                      <p className="font-bold text-white">Operations Director Superuser</p>
                      <p className="text-slate-400 text-[11px]">System Role: Central AutoCare 360 Admin</p>
                      <p className="text-[10px] text-purple-400 font-mono">Full Read/Write on SLAs, Tech Workloads, Invoices</p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    id="login-submit-btn"
                    type="button"
                    disabled={isSubmitting}
                    onClick={() =>
                      handleDirectLogin(
                        selectedRole,
                        currentRoleConfig.route,
                        selectedRole === 'CUSTOMER' ? tempCustomerId : undefined,
                        selectedRole === 'TECHNICIAN' ? tempTechId : undefined
                      )
                    }
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg transition-all ${
                      selectedRole === 'CUSTOMER'
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : selectedRole === 'SERVICE_ADVISOR'
                        ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                        : selectedRole === 'TECHNICIAN'
                        ? 'bg-amber-600 hover:bg-amber-700 text-white'
                        : 'bg-purple-600 hover:bg-purple-700 text-white'
                    }`}
                  >
                    {isSubmitting ? (
                      <span>Entering Portal...</span>
                    ) : (
                      <>
                        <span>Enter {currentRoleConfig.shortTitle} Portal</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              ) : (
                /* Direct Credential Form */
                <form onSubmit={handleCredentialSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {selectedRole === 'CUSTOMER' ? 'Phone Number or Customer ID' : 'Staff Identifier / Email'}
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                      <input
                        type="text"
                        required
                        value={phoneOrId}
                        onChange={(e) => setPhoneOrId(e.target.value)}
                        placeholder={
                          selectedRole === 'CUSTOMER'
                            ? '+91 98201 22334 or CUST-001'
                            : 'staff@autocare360.com or ADV-01'
                        }
                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      PIN Code or Access Key
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                      <input
                        type="password"
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        placeholder="••••"
                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">
                      Demo mode: Any 4-digit PIN is accepted.
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition-all"
                  >
                    {isSubmitting ? (
                      <span>Verifying...</span>
                    ) : (
                      <>
                        <span>Authenticate & Enter {currentRoleConfig.shortTitle} Portal</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* Requirement Hint Box */}
              <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60 flex items-start gap-2 text-[11px] text-slate-400">
                <Info className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  Logging in sets your active view. You can quickly switch between roles anytime using the top navigation switcher.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Matrix: "Who Can Login & What Is Their Requirement?" */}
        <div className="mt-8 bg-slate-950/60 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
              Role Access & Requirement Matrix
            </span>
            <span className="text-[11px] text-slate-500">
              AutoCare 360 Automotive Lifecycle Map
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {roleDefinitions.map((item) => (
              <div
                key={item.role}
                className={`p-3 rounded-lg border transition-all ${
                  selectedRole === item.role
                    ? 'bg-slate-900 border-blue-500/70 text-slate-200'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-white text-xs">{item.shortTitle}</span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${item.badgeClass}`}>
                    {item.role}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug mb-2">
                  {item.requirement}
                </p>
                <button
                  type="button"
                  onClick={() => handleDirectLogin(item.role, item.route)}
                  className="text-[10px] font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                  <span>Quick Access</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 border-t border-slate-800 text-center text-xs text-slate-500">
        AutoCare 360 • Intelligent Vehicle Health & Fleet Management System
      </footer>
    </div>
  );
};
