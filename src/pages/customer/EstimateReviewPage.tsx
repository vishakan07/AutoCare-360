import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import {
  FileText,
  CheckCircle,
  XCircle,
  RefreshCw,
  Car,
  Clock,
  ShieldCheck,
  Wrench,
  AlertTriangle,
  ArrowLeft,
  DollarSign,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const EstimateReviewPage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const {
    serviceRequests,
    estimates,
    inspections,
    approveEstimate,
    rejectEstimate,
    requestEstimateRevision,
  } = useApp();

  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [revisionModalOpen, setRevisionModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [revisionNotes, setRevisionNotes] = useState('');

  const request = serviceRequests.find((r) => r.id === serviceId) || serviceRequests[0];
  const estimate = request?.estimateId ? estimates[request.estimateId] : null;
  const inspection = request?.inspectionId ? inspections[request.inspectionId] : null;

  if (!request || !estimate) {
    return (
      <div className="p-10 bg-white rounded-2xl border border-slate-200 text-center">
        <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <h2 className="text-lg font-bold text-slate-800">No Estimate Available Yet</h2>
        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
          The service advisor has not finalized the quotation for this request yet. Please check back after digital inspection.
        </p>
        <button
          onClick={() => navigate('/customer/requests')}
          className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold"
        >
          Back to Requests
        </button>
      </div>
    );
  }

  const handleApprove = () => {
    approveEstimate(request.id);
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch {
      // fallback
    }
  };

  const handleReject = () => {
    if (!rejectReason) return;
    rejectEstimate(request.id, rejectReason);
    setRejectModalOpen(false);
  };

  const handleRequestRevision = () => {
    if (!revisionNotes) return;
    requestEstimateRevision(request.id, revisionNotes);
    setRevisionModalOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back link */}
      <button
        onClick={() => navigate('/customer/requests')}
        className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Service Requests</span>
      </button>

      {/* Header Summary */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
              {request.id}
            </span>
            <StatusBadge status={request.status} />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
            Service Estimate & Quotation Review
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Vehicle: <strong>{request.vehicleName}</strong> ({request.vehicleNumber}) • Customer: {request.customerName}
          </p>
        </div>

        <div className="text-right bg-blue-50 p-4 rounded-xl border border-blue-200">
          <span className="text-[11px] font-bold uppercase tracking-wider text-blue-800 block">Grand Total</span>
          <span className="text-2xl sm:text-3xl font-black text-blue-900">
            ₹{estimate.grandTotal.toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] text-blue-600 block mt-0.5">Inclusive of OEM parts & taxes</span>
        </div>
      </div>

      {/* Inspection Findings Section */}
      {inspection && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-900">Certified Digital Inspection Findings</h3>
            </div>
            <span className="text-xs text-slate-400">Inspected by {inspection.advisorName} ({inspection.date})</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            {Object.values(inspection.checklist).map((item) => (
              <div
                key={item.component}
                className={`p-2.5 rounded-lg border flex flex-col justify-between ${
                  item.status === 'CRITICAL'
                    ? 'bg-rose-50 border-rose-200 text-rose-900'
                    : item.status === 'ATTENTION'
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold">{item.component}</span>
                  <span className="text-[10px] font-black">{item.status}</span>
                </div>
                {item.notes && <p className="text-[10px] text-slate-600 mt-1 line-clamp-2">{item.notes}</p>}
              </div>
            ))}
          </div>

          {inspection.overallObservations && (
            <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 mt-2">
              <strong>Advisor Observations:</strong> {inspection.overallObservations}
            </p>
          )}
        </div>
      )}

      {/* Itemized Parts & Labor Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Parts Column */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Wrench className="w-4 h-4 text-blue-600" />
                Required Spare Parts
              </h3>
              <span className="text-xs font-bold text-slate-500">{estimate.parts.length} items</span>
            </div>

            <div className="space-y-2.5">
              {estimate.parts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs"
                >
                  <span className="font-medium text-slate-800">{p.name}</span>
                  <span className="font-mono font-bold text-slate-900">₹{p.cost.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-slate-900">
            <span>Parts Total</span>
            <span className="font-mono text-sm">₹{estimate.partsTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Labor Column */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-600" />
                Labor & Workshop Charges
              </h3>
              <span className="text-xs font-bold text-slate-500">{estimate.labor.length} operations</span>
            </div>

            <div className="space-y-2.5">
              {estimate.labor.map((l) => (
                <div
                  key={l.id}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs"
                >
                  <span className="font-medium text-slate-800">{l.name}</span>
                  <span className="font-mono font-bold text-slate-900">₹{l.cost.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-slate-900">
            <span>Labor Total</span>
            <span className="font-mono text-sm">₹{estimate.laborTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>

      {/* Dynamic Total Formula Summary Box */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs text-slate-400 font-mono">Quotation Equation:</span>
          <p className="text-sm font-bold text-slate-200 mt-0.5">
            Parts Total (₹{estimate.partsTotal.toLocaleString('en-IN')}) + Labor Total (₹
            {estimate.laborTotal.toLocaleString('en-IN')}) = Grand Total
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider">Final Approval Amount</span>
          <div className="text-3xl font-black text-white font-mono">
            ₹{estimate.grandTotal.toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        {request.status === 'APPROVED' ? (
          <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-300 flex items-center gap-2 text-xs font-bold w-full">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <span>Estimate has been approved. The workshop is assigning a qualified technician.</span>
          </div>
        ) : request.status === 'REJECTED' ? (
          <div className="p-3 bg-rose-50 text-rose-800 rounded-xl border border-rose-300 flex items-center gap-2 text-xs font-bold w-full">
            <XCircle className="w-5 h-5 text-rose-600" />
            <span>You have rejected this estimate. Contact advisor for assistance.</span>
          </div>
        ) : request.status === 'ESTIMATE REVISION' ? (
          <div className="p-3 bg-amber-50 text-amber-800 rounded-xl border border-amber-300 flex items-center gap-2 text-xs font-bold w-full">
            <RefreshCw className="w-5 h-5 text-amber-600 animate-spin" />
            <span>Revision requested. The service advisor is revising the quote for you.</span>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRejectModalOpen(true)}
                className="px-4 py-2.5 border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-800 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <XCircle className="w-4 h-4 text-rose-600" />
                <span>Reject Estimate</span>
              </button>
              <button
                type="button"
                onClick={() => setRevisionModalOpen(true)}
                className="px-4 py-2.5 border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Request Changes</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleApprove}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Approve Estimate (₹{estimate.grandTotal.toLocaleString('en-IN')})</span>
            </button>
          </>
        )}
      </div>

      {/* Reject Modal */}
      {rejectModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900">Reject Service Estimate</h3>
            <p className="text-xs text-slate-500 mt-1">Please provide the reason for declining this estimate.</p>

            <textarea
              rows={3}
              placeholder="e.g. Total cost exceeds budget / Will get repairs done elsewhere..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              className="w-full mt-3 p-3 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
            />

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setRejectModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                className="px-4 py-2 bg-rose-600 text-white text-xs font-bold rounded-lg hover:bg-rose-700"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Revision Modal */}
      {revisionModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900">Request Estimate Revision</h3>
            <p className="text-xs text-slate-500 mt-1">Specify changes, optional parts removal, or alternative services.</p>

            <textarea
              rows={3}
              placeholder="e.g. Please postpone tyre replacement to next service / Use standard synthetic oil instead..."
              value={revisionNotes}
              onChange={(e) => setRevisionNotes(e.target.value)}
              className="w-full mt-3 p-3 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setRevisionModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleRequestRevision}
                className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700"
              >
                Submit Revision Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
