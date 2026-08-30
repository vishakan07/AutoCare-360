import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { EstimateItem } from '../../types';
import {
  FileText,
  Plus,
  Trash2,
  ArrowLeft,
  Send,
  Wrench,
  Clock,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  Layers,
} from 'lucide-react';

export const AdvisorEstimatePage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const { serviceRequests, estimates, inspections, saveEstimate } = useApp();

  const request = serviceRequests.find((r) => r.id === serviceId) || serviceRequests[0];
  const existingEstimate = request?.estimateId ? estimates[request.estimateId] : null;
  const inspection = request?.inspectionId ? inspections[request.inspectionId] : null;

  // Initialize Parts
  const [parts, setParts] = useState<EstimateItem[]>(
    existingEstimate?.parts || [
      { id: 'part-1', name: 'Synthetic Engine Oil (5W-30 4L)', cost: 2800, quantity: 1 },
      { id: 'part-2', name: 'OEM Engine Oil Filter', cost: 650, quantity: 1 },
      { id: 'part-3', name: 'Front Ceramic Brake Pads Set', cost: 3200, quantity: 1 },
    ]
  );

  // Initialize Labor
  const [labor, setLabor] = useState<EstimateItem[]>(
    existingEstimate?.labor || [
      { id: 'labor-1', name: 'Scheduled Comprehensive Periodic Service', cost: 1800 },
      { id: 'labor-2', name: 'Brake Caliper Servicing & Rotor Polishing', cost: 850 },
    ]
  );

  // Custom Item inputs
  const [newPartName, setNewPartName] = useState('');
  const [newPartCost, setNewPartCost] = useState('');
  const [newLaborName, setNewLaborName] = useState('');
  const [newLaborCost, setNewLaborCost] = useState('');

  const [notes, setNotes] = useState(
    existingEstimate?.notes ||
      'Includes OEM certified spares, waste disposal, and 6-month mechanical workmanship warranty.'
  );

  if (!request) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-slate-200">
        <p className="text-slate-500">Service request not found.</p>
        <button onClick={() => navigate('/advisor')} className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold">
          Back to Queue
        </button>
      </div>
    );
  }

  // Dynamic Sums
  const partsTotal = parts.reduce((sum, p) => sum + p.cost * (p.quantity || 1), 0);
  const laborTotal = labor.reduce((sum, l) => sum + l.cost, 0);
  const grandTotal = partsTotal + laborTotal;

  const handleAddPart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPartName || !newPartCost) return;

    setParts([
      ...parts,
      {
        id: `part-${Date.now()}`,
        name: newPartName,
        cost: Number(newPartCost),
        quantity: 1,
      },
    ]);
    setNewPartName('');
    setNewPartCost('');
  };

  const handleRemovePart = (id: string) => {
    setParts(parts.filter((p) => p.id !== id));
  };

  const handleAddLabor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLaborName || !newLaborCost) return;

    setLabor([
      ...labor,
      {
        id: `labor-${Date.now()}`,
        name: newLaborName,
        cost: Number(newLaborCost),
      },
    ]);
    setNewLaborName('');
    setNewLaborCost('');
  };

  const handleRemoveLabor = (id: string) => {
    setLabor(labor.filter((l) => l.id !== id));
  };

  const handleSubmitQuotation = () => {
    saveEstimate(request.id, parts, labor, notes);
    navigate('/advisor');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/advisor')}
        className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Queue</span>
      </button>

      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
              {request.id}
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded bg-blue-100 text-blue-800">
              Quotation Preparation
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
            Create Itemized Service Estimate
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Customer: <strong>{request.customerName}</strong> ({request.customerPhone}) • Vehicle: {request.vehicleName} ({request.vehicleNumber})
          </p>
        </div>

        {/* Dynamic Grand Total Callout */}
        <div className="text-right bg-blue-50 p-4 rounded-xl border border-blue-200">
          <span className="text-[11px] font-bold uppercase tracking-wider text-blue-800 block">
            Calculated Grand Total
          </span>
          <span className="text-3xl font-black text-blue-900 font-mono">
            ₹{grandTotal.toLocaleString('en-IN')}
          </span>
          <span className="text-[11px] text-blue-600 block mt-0.5">
            Parts (₹{partsTotal}) + Labor (₹{laborTotal})
          </span>
        </div>
      </div>

      {/* Inspection Reference Summary if available */}
      {inspection && (
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Diagnostic Reference: Digital Inspection Notes
            </h3>
          </div>
          <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
            {inspection.overallObservations}
          </p>
        </div>
      )}

      {/* Itemized Parts & Labor Builder Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Parts Section */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Wrench className="w-4 h-4 text-blue-600" />
                Required Spare Parts
              </h3>
              <span className="text-xs font-bold text-slate-500">{parts.length} items</span>
            </div>

            {/* Parts List */}
            <div className="space-y-2 mt-4">
              {parts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-800">{p.name}</div>
                    <div className="text-[10px] text-slate-400">Qty: {p.quantity || 1}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-slate-900">
                      ₹{(p.cost * (p.quantity || 1)).toLocaleString('en-IN')}
                    </span>
                    <button
                      onClick={() => handleRemovePart(p.id)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Part Mini Form */}
            <form onSubmit={handleAddPart} className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <span className="text-[11px] font-bold text-slate-600 block">+ Add Custom Part</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Part name (e.g. Brake Disc)"
                  value={newPartName}
                  onChange={(e) => setNewPartName(e.target.value)}
                  className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <input
                  type="number"
                  placeholder="Cost (₹)"
                  value={newPartCost}
                  onChange={(e) => setNewPartCost(e.target.value)}
                  className="w-24 px-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none font-mono"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700"
                >
                  Add
                </button>
              </div>
            </form>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between items-center text-xs font-bold text-slate-900">
            <span>Parts Subtotal</span>
            <span className="font-mono text-sm">₹{partsTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Labor Section */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-600" />
                Labor & Workshop Charges
              </h3>
              <span className="text-xs font-bold text-slate-500">{labor.length} operations</span>
            </div>

            {/* Labor List */}
            <div className="space-y-2 mt-4">
              {labor.map((l) => (
                <div
                  key={l.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-800">{l.name}</div>
                    <div className="text-[10px] text-slate-400">Workshop Operation</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-slate-900">
                      ₹{l.cost.toLocaleString('en-IN')}
                    </span>
                    <button
                      onClick={() => handleRemoveLabor(l.id)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Labor Mini Form */}
            <form onSubmit={handleAddLabor} className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <span className="text-[11px] font-bold text-slate-600 block">+ Add Workshop Labor Charge</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Operation (e.g. Wheel Alignment)"
                  value={newLaborName}
                  onChange={(e) => setNewLaborName(e.target.value)}
                  className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
                <input
                  type="number"
                  placeholder="Cost (₹)"
                  value={newLaborCost}
                  onChange={(e) => setNewLaborCost(e.target.value)}
                  className="w-24 px-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none font-mono"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700"
                >
                  Add
                </button>
              </div>
            </form>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between items-center text-xs font-bold text-slate-900">
            <span>Labor Subtotal</span>
            <span className="font-mono text-sm">₹{laborTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>

      {/* Notes & Terms */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
        <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
          Estimate Notes & Warranty Declaration
        </label>
        <textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full p-3 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Dispatch Action Bar */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs text-blue-400 font-bold uppercase tracking-wider block">
            Customer Dispatch Ready
          </span>
          <p className="text-sm font-semibold text-slate-200 mt-0.5">
            Sending this quotation sets ticket status to <strong>WAITING FOR APPROVAL</strong> and notifies customer instantly.
          </p>
        </div>

        <button
          onClick={handleSubmitQuotation}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center gap-2 self-stretch sm:self-auto justify-center"
        >
          <Send className="w-4 h-4" />
          <span>Send Quotation to Customer (₹{grandTotal.toLocaleString('en-IN')})</span>
        </button>
      </div>
    </div>
  );
};
