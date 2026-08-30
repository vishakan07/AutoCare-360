import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import { SLABadge } from '../../components/common/SLABadge';
import {
  ClipboardList,
  Layers,
  Car,
  Truck,
  Clock,
  ShieldAlert,
  Search,
  CheckCircle2,
  FileText,
  UserCheck,
  Wrench,
  Sparkles,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';

export const AdvisorDashboard: React.FC = () => {
  const { serviceRequests, technicians, vehicles, autoAssignBestTechnician } = useApp();
  const navigate = useNavigate();

  const [activeQueueTab, setActiveQueueTab] = useState<'ALL' | 'LightVehicleQueue' | 'HeavyVehicleQueue'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedRequestForHealth, setSelectedRequestForHealth] = useState<string | null>(
    serviceRequests[0]?.id || null
  );

  // KPI Calculations
  const newRequests = serviceRequests.filter((r) => r.status === 'NEW' || r.status === 'INSPECTION');
  const waitingApproval = serviceRequests.filter((r) => r.status === 'WAITING FOR APPROVAL');
  const inService = serviceRequests.filter((r) => r.status === 'IN SERVICE' || r.status === 'QUALITY CHECK');
  const slaBreached = serviceRequests.filter((r) => {
    if (r.status === 'COMPLETED') return false;
    const diff = Date.now() - new Date(r.createdAt).getTime();
    return diff > 3 * 24 * 60 * 60 * 1000;
  });

  const lightCount = serviceRequests.filter((r) => r.assignedQueue === 'LightVehicleQueue' && r.status !== 'COMPLETED').length;
  const heavyCount = serviceRequests.filter((r) => r.assignedQueue === 'HeavyVehicleQueue' && r.status !== 'COMPLETED').length;

  const filteredRequests = serviceRequests.filter((req) => {
    const matchesQueue =
      activeQueueTab === 'ALL' ? true : req.assignedQueue === activeQueueTab;
    const matchesStatus =
      statusFilter === 'ALL' ? true : req.status === statusFilter;
    const matchesSearch =
      req.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.vehicleName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.vehicleNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.customerName.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesQueue && matchesStatus && matchesSearch;
  });

  // Selected request vehicle for side health display
  const activeReqObj = serviceRequests.find((r) => r.id === selectedRequestForHealth) || serviceRequests[0];
  const activeVehicle = activeReqObj
    ? vehicles.find((v) => v.id === activeReqObj.vehicleId) || vehicles[0]
    : vehicles[0];

  return (
    <div className="space-y-4">
      {/* 4 High-Density Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Card 1: Inspection Pending */}
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Inspection Pending</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-slate-800 leading-none">{newRequests.length}</p>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
              +{serviceRequests.filter((r) => r.status === 'NEW').length} New
            </span>
          </div>
        </div>

        {/* Card 2: Waiting Approval */}
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Waiting Approval</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-slate-800 leading-none">{waitingApproval.length}</p>
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
              Customer Action
            </span>
          </div>
        </div>

        {/* Card 3: In Service */}
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">In Active Service</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-slate-800 leading-none">{inService.length}</p>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
              Bay Active
            </span>
          </div>
        </div>

        {/* Card 4: SLA Breached */}
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs border-l-4 border-l-red-500">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">SLA Breached / Risk</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-red-600 leading-none">{slaBreached.length}</p>
            <span className="text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
              Action Required
            </span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout: Left Queue Table & Right Health/Assignment Center */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left Column: Active Service Queue Table */}
        <div className="flex-1 lg:flex-[3] bg-white rounded-lg border border-slate-200 shadow-2xs flex flex-col overflow-hidden">
          {/* Table Header & Controls */}
          <div className="p-3 border-b border-slate-100 flex flex-wrap gap-2.5 justify-between items-center bg-slate-50/50">
            <div className="flex items-center gap-2">
              <h2 className="text-xs sm:text-sm font-bold text-slate-800">Active Service Queue</h2>
              <div className="flex gap-1.5">
                <button
                  onClick={() => setActiveQueueTab('LightVehicleQueue')}
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors ${
                    activeQueueTab === 'LightVehicleQueue'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200/80 text-slate-600 hover:bg-slate-300'
                  }`}
                >
                  Light: {lightCount}
                </button>
                <button
                  onClick={() => setActiveQueueTab('HeavyVehicleQueue')}
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors ${
                    activeQueueTab === 'HeavyVehicleQueue'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-200/80 text-slate-600 hover:bg-slate-300'
                  }`}
                >
                  Heavy: {heavyCount}
                </button>
                {activeQueueTab !== 'ALL' && (
                  <button
                    onClick={() => setActiveQueueTab('ALL')}
                    className="text-[10px] text-blue-600 hover:underline font-semibold"
                  >
                    Clear Filter
                  </button>
                )}
              </div>
            </div>

            {/* Quick search input */}
            <div className="flex items-center gap-2">
              <div className="relative w-44 sm:w-56">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
                <input
                  type="text"
                  placeholder="Filter ticket, vehicle..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-2.5 py-1 bg-white border border-slate-200 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-white border border-slate-200 text-slate-700 font-semibold text-xs px-2 py-1 rounded focus:outline-none"
              >
                <option value="ALL">All Stages</option>
                <option value="NEW">NEW</option>
                <option value="INSPECTION">INSPECTION</option>
                <option value="WAITING FOR APPROVAL">WAITING APPROVAL</option>
                <option value="APPROVED">APPROVED</option>
                <option value="IN SERVICE">IN SERVICE</option>
                <option value="QUALITY CHECK">QUALITY CHECK</option>
                <option value="COMPLETED">COMPLETED</option>
              </select>
            </div>
          </div>

          {/* Compact Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 sticky top-0">
                <tr className="text-[10px] text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="p-2.5 font-semibold">Service ID</th>
                  <th className="p-2.5 font-semibold">Vehicle / Customer</th>
                  <th className="p-2.5 font-semibold">Status</th>
                  <th className="p-2.5 font-semibold">SLA Status</th>
                  <th className="p-2.5 font-semibold">Priority</th>
                  <th className="p-2.5 font-semibold text-center">Action</th>
                </tr>
              </thead>
              <tbody className="text-xs divide-y divide-slate-100">
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-400">
                      No service tickets matching the filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map((req) => {
                    const isSelected = req.id === (activeReqObj?.id || '');
                    return (
                      <tr
                        key={req.id}
                        onClick={() => setSelectedRequestForHealth(req.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-blue-50/60'
                            : 'hover:bg-slate-50/70'
                        }`}
                      >
                        <td className="p-2.5 font-mono font-bold text-slate-700 whitespace-nowrap">
                          <span className="text-blue-600">{req.id}</span>
                        </td>
                        <td className="p-2.5">
                          <div className="font-bold text-slate-800 leading-tight">{req.vehicleName}</div>
                          <div className="text-[10px] text-slate-500 font-mono">
                            {req.vehicleNumber} • {req.customerName}
                          </div>
                        </td>
                        <td className="p-2.5">
                          <StatusBadge status={req.status} size="sm" />
                        </td>
                        <td className="p-2.5">
                          <SLABadge createdAt={req.createdAt} completedAt={req.completedAt} />
                        </td>
                        <td className="p-2.5">
                          <PriorityBadge priority={req.priority} />
                        </td>
                        <td className="p-2.5 text-center">
                          {req.status === 'NEW' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/advisor/inspection/${req.id}`);
                              }}
                              className="text-blue-600 hover:text-blue-800 font-bold text-[11px] px-2 py-0.5 rounded bg-blue-50 border border-blue-200 hover:bg-blue-100 transition-colors"
                            >
                              Inspect
                            </button>
                          )}
                          {req.status === 'INSPECTION' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/advisor/estimate/${req.id}`);
                              }}
                              className="text-indigo-600 hover:text-indigo-800 font-bold text-[11px] px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 transition-colors"
                            >
                              Estimate
                            </button>
                          )}
                          {req.status === 'WAITING FOR APPROVAL' && (
                            <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 font-medium">
                              Customer
                            </span>
                          )}
                          {req.status === 'APPROVED' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/advisor/assign/${req.id}`);
                              }}
                              className="text-emerald-700 hover:text-emerald-900 font-bold text-[11px] px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors"
                            >
                              Assign
                            </button>
                          )}
                          {(req.status === 'ASSIGNED' || req.status === 'IN SERVICE' || req.status === 'QUALITY CHECK') && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/customer/tracking/${req.id}`);
                              }}
                              className="text-slate-600 hover:text-slate-900 font-medium text-[11px] px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 transition-colors"
                            >
                              Track
                            </button>
                          )}
                          {req.status === 'COMPLETED' && (
                            <span className="text-[10px] text-emerald-700 font-bold">
                              Done
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Vehicle Health Diagnostics & Technician Assignment */}
        <div className="flex-1 lg:flex-[2] flex flex-col gap-3">
          {/* Vehicle Health Center Widget (Dark High-Density Card) */}
          <div className="bg-[#0F172A] text-white rounded-lg p-3.5 shadow-2xs border border-slate-800">
            <div className="flex justify-between items-start mb-3 border-b border-slate-800 pb-2.5">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Vehicle Health Center</h3>
                <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
                  {activeVehicle.brand} {activeVehicle.model} • {activeVehicle.mileage.toLocaleString()} KM
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-black text-emerald-400 leading-none">
                  {activeVehicle.health.overallScore}
                  <span className="text-xs text-slate-500 font-normal">/100</span>
                </div>
                <div className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest mt-0.5">
                  {activeVehicle.health.overallScore >= 80 ? 'Good Health' : 'Needs Service'}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between py-1 border-b border-slate-800/60 text-xs">
                <span className="text-[11px] text-slate-300">Engine Condition</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded border ${
                  activeVehicle.health.engine.status === 'Good'
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                }`}>
                  {activeVehicle.health.engine.status.toUpperCase()} ({activeVehicle.health.engine.score}%)
                </span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-slate-800/60 text-xs">
                <span className="text-[11px] text-slate-300">Brake Integrity</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded border ${
                  activeVehicle.health.brakes.status === 'Good'
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                }`}>
                  {activeVehicle.health.brakes.status.toUpperCase()} ({activeVehicle.health.brakes.score}%)
                </span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-slate-800/60 text-xs">
                <span className="text-[11px] text-slate-300">Engine Oil Status</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded border ${
                  activeVehicle.health.engineOil.status === 'Good'
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                }`}>
                  {activeVehicle.health.engineOil.status.toUpperCase()}
                </span>
              </div>

              <div className="pt-2">
                <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wider mb-1">
                  Advisor Recommendations
                </p>
                <ul className="text-[11px] text-slate-300 space-y-1 list-disc pl-3.5">
                  {activeVehicle.health.recommendations.map((rec, i) => (
                    <li key={i} className="leading-tight text-[10.5px]">{rec}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Technician Quick Allocation Widget */}
          <div className="bg-white rounded-lg border border-slate-200 p-3.5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Technician Bay Roster
                </h3>
                <span className="text-[10px] text-slate-500 font-semibold">
                  {technicians.filter((t) => t.status === 'Available').length} Ready
                </span>
              </div>

              <div className="space-y-1.5">
                {technicians.slice(0, 3).map((tech) => (
                  <div
                    key={tech.id}
                    className={`p-2 rounded border flex items-center justify-between text-xs ${
                      tech.status === 'Available'
                        ? 'bg-slate-50 border-slate-200'
                        : 'bg-slate-50/50 border-slate-100 text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-[10px]">
                        {tech.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-[11px] leading-tight">{tech.name}</p>
                        <p className="text-[9px] text-slate-500 leading-tight">
                          {tech.skills[0]} • Load: {tech.currentJobs}/3
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span
                        className={`text-[10px] font-bold ${
                          tech.status === 'Available' ? 'text-emerald-600' : 'text-slate-400'
                        }`}
                      >
                        {tech.status}
                      </span>
                      <p className="text-[9px] text-slate-400 font-mono">★ {tech.rating}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                if (activeReqObj?.status === 'APPROVED') {
                  autoAssignBestTechnician(activeReqObj.id);
                } else {
                  navigate('/advisor/queue');
                }
              }}
              className="w-full mt-3 bg-slate-900 text-white text-[10px] font-bold py-2 rounded uppercase tracking-wider hover:bg-black transition-colors"
            >
              {activeReqObj?.status === 'APPROVED' ? 'Auto Assign Best Tech' : 'Open Dedicated Queue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

