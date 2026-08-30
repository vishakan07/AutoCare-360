import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ServiceTimeline } from '../../components/common/ServiceTimeline';
import { StatusBadge } from '../../components/common/StatusBadge';
import { SLABadge } from '../../components/common/SLABadge';
import {
  Clock,
  Car,
  UserCheck,
  Wrench,
  CheckCircle2,
  FileText,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Calendar,
} from 'lucide-react';

export const ServiceTrackingPage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId?: string }>();
  const navigate = useNavigate();
  const { serviceRequests, activeCustomerId, estimates, technicians } = useApp();

  const myRequests = serviceRequests.filter((r) => r.customerId === activeCustomerId);
  
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (serviceId && myRequests.some((r) => r.id === serviceId)) return serviceId;
    return myRequests[0]?.id || '';
  });

  const currentRequest = myRequests.find((r) => r.id === selectedId) || myRequests[0];

  if (!currentRequest) {
    return (
      <div className="p-10 bg-white rounded-2xl border border-slate-200 text-center">
        <Clock className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <h2 className="text-lg font-bold text-slate-800">No Service Requests Found</h2>
        <p className="text-xs text-slate-500 mt-1">Submit a service request to track its live workshop progress.</p>
        <button
          onClick={() => navigate('/customer/book-service')}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold"
        >
          Book Service
        </button>
      </div>
    );
  }

  const assignedTech = currentRequest.technicianId
    ? technicians.find((t) => t.id === currentRequest.technicianId)
    : null;

  const estimate = currentRequest.estimateId ? estimates[currentRequest.estimateId] : null;

  return (
    <div className="space-y-6">
      {/* Header & Ticket Selector */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Clock className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Service Tracking & Live Milestones</h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time step-by-step visibility from ticket intake to certified final delivery.
          </p>
        </div>

        {myRequests.length > 1 && (
          <div className="w-full sm:w-auto">
            <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">
              Select Ticket to Track
            </label>
            <select
              value={currentRequest.id}
              onChange={(e) => setSelectedId(e.target.value)}
              className="bg-slate-50 border border-slate-300 text-slate-800 font-semibold text-xs px-3 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            >
              {myRequests.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.id} - {r.vehicleName} ({r.status})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Ticket Identity Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-extrabold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
                {currentRequest.id}
              </span>
              <StatusBadge status={currentRequest.status} size="lg" />
              <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded">
                Queue: {currentRequest.assignedQueue}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-2">{currentRequest.vehicleName}</h2>
            <p className="text-xs font-mono text-slate-500">{currentRequest.vehicleNumber} • {currentRequest.vehicleType}</p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <SLABadge
              createdAt={currentRequest.createdAt}
              completedAt={currentRequest.completedAt}
              showDetails={true}
            />
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>Created: {new Date(currentRequest.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* 8-Step Interactive Timeline */}
        <div className="py-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Lifecycle Progress (8-Stage Workflow)
          </div>
          <ServiceTimeline status={currentRequest.status} />
        </div>

        {/* Dynamic Context Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
          {/* Card 1: Problem & Scope */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Service Scope
            </span>
            <div className="text-sm font-bold text-slate-900">{currentRequest.serviceCategory}</div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              {currentRequest.problemDescription}
            </p>
          </div>

          {/* Card 2: Assigned Technician */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Assigned Specialist
            </span>
            {currentRequest.technicianName ? (
              <div>
                <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  {currentRequest.technicianName}
                </div>
                {assignedTech && (
                  <p className="text-xs text-slate-500 mt-1">
                    Rating: ★{assignedTech.rating} • {assignedTech.skills.join(', ')}
                  </p>
                )}
                <span className="inline-block mt-2 px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded text-[10px] font-bold">
                  Active in Bay
                </span>
              </div>
            ) : (
              <div className="text-xs text-slate-500 py-1">
                Technician will be assigned after estimate approval.
              </div>
            )}
          </div>

          {/* Card 3: Estimate / Action */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Estimate & Billing
              </span>
              {estimate ? (
                <div>
                  <div className="text-base font-black text-slate-900 font-mono">
                    ₹{estimate.grandTotal.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Parts (₹{estimate.partsTotal}) + Labor (₹{estimate.laborTotal})
                  </p>
                </div>
              ) : (
                <div className="text-xs text-slate-500 py-1">
                  Pending digital inspection completion.
                </div>
              )}
            </div>

            {currentRequest.status === 'WAITING FOR APPROVAL' && (
              <button
                onClick={() => navigate(`/customer/estimate/${currentRequest.id}`)}
                className="mt-3 w-full py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1"
              >
                <FileText className="w-3.5 h-3.5" />
                Review & Approve Quote
              </button>
            )}

            {currentRequest.status === 'COMPLETED' && (
              <button
                onClick={() => navigate('/customer/history')}
                className="mt-3 w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                View Invoiced Record
              </button>
            )}
          </div>
        </div>

        {/* Execution Checklist (Visible when in service) */}
        {currentRequest.executionChecklist && (
          <div className="p-5 bg-blue-50/60 rounded-xl border border-blue-200">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                Workshop Technical Execution Milestones
              </span>
              <span className="text-xs font-semibold text-blue-700">
                {Object.values(currentRequest.executionChecklist).filter(Boolean).length} / 5 Stages Completed
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
              <div
                className={`p-2.5 rounded-lg border flex items-center gap-2 ${
                  currentRequest.executionChecklist.vehicleReceived
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-300 font-semibold'
                    : 'bg-white text-slate-500 border-slate-200'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Vehicle Received</span>
              </div>
              <div
                className={`p-2.5 rounded-lg border flex items-center gap-2 ${
                  currentRequest.executionChecklist.inspectionCompleted
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-300 font-semibold'
                    : 'bg-white text-slate-500 border-slate-200'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Inspection</span>
              </div>
              <div
                className={`p-2.5 rounded-lg border flex items-center gap-2 ${
                  currentRequest.executionChecklist.partsVerified
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-300 font-semibold'
                    : 'bg-white text-slate-500 border-slate-200'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Parts Verified</span>
              </div>
              <div
                className={`p-2.5 rounded-lg border flex items-center gap-2 ${
                  currentRequest.executionChecklist.serviceCompleted
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-300 font-semibold'
                    : 'bg-white text-slate-500 border-slate-200'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Service Done</span>
              </div>
              <div
                className={`p-2.5 rounded-lg border flex items-center gap-2 ${
                  currentRequest.executionChecklist.qualityCheck
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-300 font-semibold'
                    : 'bg-white text-slate-500 border-slate-200'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Quality Check</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
