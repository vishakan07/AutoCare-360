import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import {
  Wrench,
  CheckCircle2,
  CheckSquare,
  Square,
  ArrowLeft,
  ShieldCheck,
  Clock,
  Car,
  PackageCheck,
  Send,
  AlertCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const TechnicianExecutionPage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const {
    serviceRequests,
    estimates,
    inspections,
    updateExecutionChecklist,
    updateServiceStatus,
    completeService,
    activeTechnicianId,
    technicians,
  } = useApp();

  const request = serviceRequests.find((r) => r.id === serviceId) || serviceRequests[0];
  const estimate = request?.estimateId ? estimates[request.estimateId] : null;
  const inspection = request?.inspectionId ? inspections[request.inspectionId] : null;
  const tech = technicians.find((t) => t.id === activeTechnicianId) || technicians[0];

  const initialChecklist = request?.executionChecklist || {
    vehicleReceived: true,
    inspectionCompleted: true,
    partsVerified: false,
    serviceCompleted: false,
    qualityCheck: false,
  };

  const [checklist, setChecklist] = useState(initialChecklist);
  const [techNotes, setTechNotes] = useState(
    'Replaced engine oil and OEM filter. Checked brake pads and calibrated tire pressures to 33 PSI. All sensors normal.'
  );

  // Verified parts toggles
  const [verifiedParts, setVerifiedParts] = useState<{ [key: string]: boolean }>({});

  if (!request) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-slate-200">
        <p className="text-slate-500">Service request not found.</p>
        <button
          onClick={() => navigate('/technician')}
          className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold"
        >
          Back to Workstation
        </button>
      </div>
    );
  }

  const handleToggleChecklist = (key: keyof typeof checklist) => {
    const updated = { ...checklist, [key]: !checklist[key] };
    setChecklist(updated);
    updateExecutionChecklist(request.id, updated);

    // Auto update status to IN SERVICE or QUALITY CHECK based on progress
    if (key === 'serviceCompleted' && updated.serviceCompleted && request.status !== 'QUALITY CHECK') {
      updateServiceStatus(request.id, 'QUALITY CHECK');
    }
  };

  const handleCompleteService = () => {
    completeService(request.id, techNotes);
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // fallback
    }
    navigate('/technician');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/technician')}
        className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Workstation Dashboard</span>
      </button>

      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
              {request.id}
            </span>
            <StatusBadge status={request.status} />
            <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
              {request.assignedQueue}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
            Service Execution Bay & Quality Audit
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Vehicle: <strong>{request.vehicleName}</strong> ({request.vehicleNumber}) • Technician: {tech.name}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {request.status === 'ASSIGNED' && (
            <button
              onClick={() => updateServiceStatus(request.id, 'IN SERVICE')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors"
            >
              Move to IN SERVICE
            </button>
          )}

          {request.status === 'IN SERVICE' && (
            <button
              onClick={() => updateServiceStatus(request.id, 'QUALITY CHECK')}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors"
            >
              Move to QUALITY CHECK
            </button>
          )}
        </div>
      </div>

      {/* Issue Summary & Approved Scope */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Customer Reported Issue & Category
          </span>
          <div className="text-sm font-bold text-slate-900">{request.serviceCategory}</div>
          <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
            {request.problemDescription}
          </p>
        </div>

        {inspection && (
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Advisor Inspection Diagnosis
            </span>
            <div className="text-sm font-bold text-slate-900">Digital Inspection Report</div>
            <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
              {inspection.overallObservations}
            </p>
          </div>
        )}
      </div>

      {/* Parts Required & Verification Checklist */}
      {estimate && estimate.parts.length > 0 && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <PackageCheck className="w-5 h-5 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-900">
                Approved Replacement Parts Checklist
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-semibold">
              Click to verify installation in bay
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {estimate.parts.map((p) => {
              const isChecked = !!verifiedParts[p.id];
              return (
                <div
                  key={p.id}
                  onClick={() =>
                    setVerifiedParts((prev) => ({ ...prev, [p.id]: !prev[p.id] }))
                  }
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    isChecked
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-2xs'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {isChecked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <span className="text-xs font-semibold">{p.name}</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500">Qty {p.quantity || 1}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5-Stage Execution Checklist */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900">
              5-Stage Workshop Execution Milestones
            </h3>
          </div>
          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded">
            {Object.values(checklist).filter(Boolean).length} / 5 Stages Completed
          </span>
        </div>

        <div className="space-y-3">
          {/* Item 1 */}
          <div
            onClick={() => handleToggleChecklist('vehicleReceived')}
            className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
              checklist.vehicleReceived
                ? 'bg-emerald-50 border-emerald-300'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              {checklist.vehicleReceived ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <Square className="w-5 h-5 text-slate-400 shrink-0" />
              )}
              <div>
                <h4 className="text-xs font-bold text-slate-900">1. Vehicle Received in Bay</h4>
                <p className="text-[11px] text-slate-500">Chassis placed on lift and wheel chocks positioned.</p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-emerald-700">
              {checklist.vehicleReceived ? 'VERIFIED' : 'PENDING'}
            </span>
          </div>

          {/* Item 2 */}
          <div
            onClick={() => handleToggleChecklist('inspectionCompleted')}
            className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
              checklist.inspectionCompleted
                ? 'bg-emerald-50 border-emerald-300'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              {checklist.inspectionCompleted ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <Square className="w-5 h-5 text-slate-400 shrink-0" />
              )}
              <div>
                <h4 className="text-xs font-bold text-slate-900">2. Pre-Service Fault Confirmation</h4>
                <p className="text-[11px] text-slate-500">Diagnostic code scan and visual check performed.</p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-emerald-700">
              {checklist.inspectionCompleted ? 'VERIFIED' : 'PENDING'}
            </span>
          </div>

          {/* Item 3 */}
          <div
            onClick={() => handleToggleChecklist('partsVerified')}
            className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
              checklist.partsVerified
                ? 'bg-emerald-50 border-emerald-300'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              {checklist.partsVerified ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <Square className="w-5 h-5 text-slate-400 shrink-0" />
              )}
              <div>
                <h4 className="text-xs font-bold text-slate-900">3. Replacement Parts Quality & Fitment</h4>
                <p className="text-[11px] text-slate-500">OEM part numbers cross-matched and fluids verified.</p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-emerald-700">
              {checklist.partsVerified ? 'VERIFIED' : 'PENDING'}
            </span>
          </div>

          {/* Item 4 */}
          <div
            onClick={() => handleToggleChecklist('serviceCompleted')}
            className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
              checklist.serviceCompleted
                ? 'bg-emerald-50 border-emerald-300'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              {checklist.serviceCompleted ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <Square className="w-5 h-5 text-slate-400 shrink-0" />
              )}
              <div>
                <h4 className="text-xs font-bold text-slate-900">4. Mechanical & Electrical Servicing Complete</h4>
                <p className="text-[11px] text-slate-500">All requested repair operations and part installs executed.</p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-emerald-700">
              {checklist.serviceCompleted ? 'VERIFIED' : 'PENDING'}
            </span>
          </div>

          {/* Item 5 */}
          <div
            onClick={() => handleToggleChecklist('qualityCheck')}
            className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
              checklist.qualityCheck
                ? 'bg-emerald-50 border-emerald-300'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              {checklist.qualityCheck ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <Square className="w-5 h-5 text-slate-400 shrink-0" />
              )}
              <div>
                <h4 className="text-xs font-bold text-slate-900">5. Final Quality Audit & Road Test Sign-off</h4>
                <p className="text-[11px] text-slate-500">OBD-II error codes cleared, torque bolts verified, wash complete.</p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-emerald-700">
              {checklist.qualityCheck ? 'VERIFIED' : 'PENDING'}
            </span>
          </div>
        </div>
      </div>

      {/* Technician Notes */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
        <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
          Technician Completion Notes & Workmanship Certification
        </label>
        <textarea
          rows={3}
          value={techNotes}
          onChange={(e) => setTechNotes(e.target.value)}
          className="w-full p-3 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Final Completion Banner */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider block">
            Step 8: Complete Service & Notify Customer
          </span>
          <p className="text-sm font-semibold text-slate-200 mt-0.5">
            Marks ticket as <strong>COMPLETED</strong>, records customer invoice, and sends automated completion notification.
          </p>
        </div>

        <button
          onClick={handleCompleteService}
          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center gap-2 self-stretch sm:self-auto justify-center"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Complete Service & Finalize Delivery</span>
        </button>
      </div>
    </div>
  );
};
