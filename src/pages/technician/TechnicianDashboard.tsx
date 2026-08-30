import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import { SLABadge } from '../../components/common/SLABadge';
import {
  Wrench,
  Clock,
  CheckCircle2,
  AlertCircle,
  Play,
  ShieldCheck,
  Star,
  UserCheck,
  ArrowRight,
  Car,
  Truck,
} from 'lucide-react';

export const TechnicianDashboard: React.FC = () => {
  const { serviceRequests, activeTechnicianId, technicians, updateServiceStatus } = useApp();
  const navigate = useNavigate();

  const currentTech = technicians.find((t) => t.id === activeTechnicianId) || technicians[0];

  // Requests assigned to this technician or general queue
  const assignedJobs = serviceRequests.filter(
    (r) =>
      r.technicianId === currentTech.id ||
      r.status === 'ASSIGNED' ||
      r.status === 'IN SERVICE' ||
      r.status === 'QUALITY CHECK'
  );

  const activeInBay = assignedJobs.filter((r) => r.status === 'IN SERVICE');
  const pendingStart = assignedJobs.filter((r) => r.status === 'ASSIGNED');
  const inQualityCheck = assignedJobs.filter((r) => r.status === 'QUALITY CHECK');
  const completedJobs = serviceRequests.filter(
    (r) => r.technicianId === currentTech.id && r.status === 'COMPLETED'
  );

  return (
    <div className="space-y-4">
      {/* 4 High Density Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Card 1: Assigned to Bay */}
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Assigned to Bay</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-slate-800 leading-none">{assignedJobs.length}</p>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
              Active Queue
            </span>
          </div>
        </div>

        {/* Card 2: In Active Execution */}
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">In Execution</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-slate-800 leading-none">{activeInBay.length}</p>
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
              Bay Active
            </span>
          </div>
        </div>

        {/* Card 3: Quality Check */}
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Quality Audit</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-slate-800 leading-none">{inQualityCheck.length}</p>
            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">
              Final Check
            </span>
          </div>
        </div>

        {/* Card 4: Efficiency Rating */}
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Rating & SLA</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-slate-800 leading-none">★ {currentTech.rating}</p>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
              99.2% On-Time
            </span>
          </div>
        </div>
      </div>

      {/* Assigned Service Tickets Workstation List */}
      <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <h2 className="text-xs sm:text-sm font-bold text-slate-800">Technician Assigned Workstation</h2>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full border border-blue-200">
              {currentTech.name} ({currentTech.skills.join(', ')})
            </span>
          </div>
          <span className="text-[11px] font-mono font-bold text-slate-600">
            {assignedJobs.length} active jobs
          </span>
        </div>

        {assignedJobs.length === 0 ? (
          <div className="py-8 text-center border border-dashed border-slate-200 rounded-lg bg-slate-50">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-1.5" />
            <h3 className="text-xs font-bold text-slate-800">All Assigned Jobs Completed</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Your workstation bay is available for incoming vehicles.</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {assignedJobs.map((req) => (
              <div
                key={req.id}
                className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/40 hover:border-blue-400 hover:bg-white transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-2xs"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200">
                      {req.id}
                    </span>
                    <StatusBadge status={req.status} size="sm" />
                    <PriorityBadge priority={req.priority} />
                    <span className="text-[10px] font-mono text-slate-500 bg-slate-200/70 px-1.5 py-0.2 rounded">
                      {req.assignedQueue}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">{req.vehicleName}</h3>
                    <p className="text-[10.5px] font-mono text-slate-500">
                      {req.vehicleNumber} • {req.vehicleType} • Cust: {req.customerName}
                    </p>
                  </div>

                  <p className="text-[11px] text-slate-600">
                    <strong>Service Requirement:</strong> {req.serviceCategory} — {req.problemDescription}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-2 border-t lg:border-t-0 pt-2 lg:pt-0 border-slate-200">
                  <SLABadge createdAt={req.createdAt} completedAt={req.completedAt} />

                  <div className="flex items-center gap-2">
                    {req.status === 'ASSIGNED' && (
                      <button
                        onClick={() => {
                          updateServiceStatus(req.id, 'IN SERVICE');
                          navigate(`/technician/execution/${req.id}`);
                        }}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded font-bold text-xs shadow-xs transition-colors flex items-center gap-1"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Start in Bay</span>
                      </button>
                    )}

                    {(req.status === 'IN SERVICE' || req.status === 'QUALITY CHECK') && (
                      <button
                        onClick={() => navigate(`/technician/execution/${req.id}`)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-xs shadow-xs transition-colors flex items-center gap-1"
                      >
                        <Wrench className="w-3 h-3" />
                        <span>Workstation Checklist</span>
                      </button>
                    )}

                    {req.status === 'COMPLETED' && (
                      <span className="text-[10.5px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Completed & Invoiced
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

