import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ServiceCategory, ServicePriority } from '../../types';
import {
  Wrench,
  Car,
  Calendar,
  AlertCircle,
  Clock,
  CheckCircle2,
  Send,
  Layers,
  Sparkles,
} from 'lucide-react';

export const BookServicePage: React.FC = () => {
  const { vehicles, activeCustomerId, createServiceRequest } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const myVehicles = vehicles.filter((v) => v.customerId === activeCustomerId);

  const initialVehicleId = searchParams.get('vehicleId') || myVehicles[0]?.id || '';
  const initialCategory = (searchParams.get('category') as ServiceCategory) || 'General Service';
  const initialProblem = searchParams.get('problem') || '';

  const [formData, setFormData] = useState({
    vehicleId: initialVehicleId,
    serviceCategory: initialCategory,
    problemDescription: initialProblem,
    preferredDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    priority: 'Medium' as ServicePriority,
    additionalNotes: '',
  });

  const [createdRequestInfo, setCreatedRequestInfo] = useState<{
    id: string;
    queue: string;
    vehicleName: string;
  } | null>(null);

  useEffect(() => {
    if (initialVehicleId) setFormData((p) => ({ ...p, vehicleId: initialVehicleId }));
    if (initialCategory) setFormData((p) => ({ ...p, serviceCategory: initialCategory }));
    if (initialProblem) setFormData((p) => ({ ...p, problemDescription: initialProblem }));
  }, [initialVehicleId, initialCategory, initialProblem]);

  const categories: ServiceCategory[] = [
    'General Service',
    'Engine',
    'Brakes',
    'Tyres',
    'Battery',
    'Oil Change',
    'AC Service',
    'Electrical',
    'Other',
  ];

  const selectedVehicle = myVehicles.find((v) => v.id === formData.vehicleId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.vehicleId || !formData.problemDescription) return;

    const newReq = createServiceRequest({
      vehicleId: formData.vehicleId,
      serviceCategory: formData.serviceCategory,
      problemDescription: formData.problemDescription,
      preferredDate: formData.preferredDate,
      priority: formData.priority,
      additionalNotes: formData.additionalNotes,
    });

    setCreatedRequestInfo({
      id: newReq.id,
      queue: newReq.assignedQueue,
      vehicleName: newReq.vehicleName,
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Wrench className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Book Vehicle Service</h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Submit a repair or periodic service order. Our advisors will inspect your vehicle and generate an estimate.
          </p>
        </div>
      </div>

      {/* Success Modal / State */}
      {createdRequestInfo ? (
        <div className="bg-white rounded-2xl border border-emerald-200 p-8 shadow-lg text-center space-y-4 animate-in fade-in zoom-in-95">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <h2 className="text-2xl font-black text-slate-900">Service Request Created Successfully!</h2>

          <div className="max-w-md mx-auto p-4 bg-slate-50 rounded-xl border border-slate-200 text-left space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Service ID:</span>
              <span className="font-mono font-bold text-blue-600 text-sm">{createdRequestInfo.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Vehicle:</span>
              <span className="font-semibold text-slate-800">{createdRequestInfo.vehicleName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Assigned Routing Queue:</span>
              <span className="font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                {createdRequestInfo.queue}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Initial Status:</span>
              <span className="font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                NEW (Queued for Inspection)
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-500 max-w-md mx-auto">
            A service advisor has been notified. Once digital inspection is performed, you will receive an itemized estimate to review and approve.
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={() => navigate(`/customer/tracking/${createdRequestInfo.id}`)}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors"
            >
              Track Live Service Timeline
            </button>
            <button
              onClick={() => navigate('/customer/requests')}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
            >
              View All Requests
            </button>
          </div>
        </div>
      ) : (
        /* Form Card */
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          {myVehicles.length === 0 ? (
            <div className="text-center py-8">
              <Car className="w-10 h-10 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-700">No vehicles found in your account</p>
              <p className="text-xs text-slate-500 mt-1 mb-4">Please add a vehicle before booking a service.</p>
              <button
                onClick={() => navigate('/customer/vehicles')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold"
              >
                Add Vehicle Now
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Field 1: Select Vehicle */}
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  1. Select Vehicle *
                </label>
                <select
                  required
                  value={formData.vehicleId}
                  onChange={(e) => setFormData({ ...formData, vehicleId: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  {myVehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.brand} {v.model} ({v.vehicleNumber}) — {v.vehicleType} [Odo: {v.mileage.toLocaleString()} km]
                    </option>
                  ))}
                </select>

                {selectedVehicle && (
                  <div className="mt-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between text-xs text-slate-600">
                    <span>
                      Type: <strong>{selectedVehicle.vehicleType}</strong>
                    </span>
                    <span>
                      Automatic Routing: <strong className="font-mono text-blue-600">{selectedVehicle.vehicleType === 'Light Vehicle' ? 'LightVehicleQueue' : 'HeavyVehicleQueue'}</strong>
                    </span>
                  </div>
                )}
              </div>

              {/* Field 2: Service Category */}
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  2. Service Category *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {categories.map((cat) => {
                    const isSelected = formData.serviceCategory === cat;
                    return (
                      <button
                        type="button"
                        key={cat}
                        onClick={() => setFormData({ ...formData, serviceCategory: cat })}
                        className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-blue-50 border-blue-500 text-blue-700 ring-1 ring-blue-500'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span>{cat}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Field 3: Problem Description */}
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  3. Problem Description / Requested Repairs *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe the issue, strange noises, warning lights or specific maintenance requirements..."
                  value={formData.problemDescription}
                  onChange={(e) => setFormData({ ...formData, problemDescription: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Field 4 & 5: Preferred Date & Priority */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                    4. Preferred Service Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                    5. Service Priority *
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) =>
                      setFormData({ ...formData, priority: e.target.value as ServicePriority })
                    }
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="Low">Low (Routine Checkup)</option>
                    <option value="Medium">Medium (Standard Scheduled Service)</option>
                    <option value="High">High (Immediate Attention Required)</option>
                    <option value="Urgent">Urgent (Breakdown / Safety Critical)</option>
                  </select>
                </div>
              </div>

              {/* Field 6: Additional Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  6. Additional Notes (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Complimentary wash requested, doorstep pickup, etc."
                  value={formData.additionalNotes}
                  onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* SLA Banner */}
              <div className="p-4 bg-slate-900 text-white rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span>SLA Guarantee: Standard turnaround goal is <strong>2 Days</strong> (Hard deadline: 3 Days).</span>
                </div>
                <span className="text-emerald-400 font-bold hidden sm:inline">Active AutoCare SLA Protocol</span>
              </div>

              {/* Submit Button */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => navigate('/customer')}
                  className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Service Request</span>
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
