import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { HealthStatus, InspectionItem } from '../../types';
import {
  ClipboardList,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  FileText,
  Car,
  Wrench,
  Disc,
  BatteryCharging,
  Gauge,
  Droplet,
  Layers,
  Cog,
  Save,
} from 'lucide-react';

export const AdvisorInspectionPage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const { serviceRequests, inspections, saveInspection, vehicles } = useApp();

  const request = serviceRequests.find((r) => r.id === serviceId) || serviceRequests[0];
  const vehicle = vehicles.find((v) => v.id === request?.vehicleId);
  const existingInspection = request?.inspectionId ? inspections[request.inspectionId] : null;

  // Initialize checklist state with vehicle's current health or defaults
  const [checklist, setChecklist] = useState({
    engine: {
      component: 'Engine',
      status: (existingInspection?.checklist.engine.status || vehicle?.health.engine.status || 'Good').toUpperCase() as 'GOOD' | 'ATTENTION' | 'CRITICAL',
      score: existingInspection?.checklist.engine.score || vehicle?.health.engine.score || 85,
      notes: existingInspection?.checklist.engine.notes || 'Engine compression normal, no oil leaks observed.',
    },
    brakes: {
      component: 'Brakes',
      status: (existingInspection?.checklist.brakes.status || vehicle?.health.brakes.status || 'Good').toUpperCase() as 'GOOD' | 'ATTENTION' | 'CRITICAL',
      score: existingInspection?.checklist.brakes.score || vehicle?.health.brakes.score || 70,
      notes: existingInspection?.checklist.brakes.notes || 'Brake pad thickness: 3.5mm. Disc surface clean.',
    },
    tyres: {
      component: 'Tyres',
      status: (existingInspection?.checklist.tyres.status || vehicle?.health.tyres.status || 'Good').toUpperCase() as 'GOOD' | 'ATTENTION' | 'CRITICAL',
      score: existingInspection?.checklist.tyres.score || vehicle?.health.tyres.score || 80,
      notes: existingInspection?.checklist.tyres.notes || 'Tread depth 4.5mm. Even wear pattern across axles.',
    },
    battery: {
      component: 'Battery',
      status: (existingInspection?.checklist.battery.status || vehicle?.health.battery.status || 'Good').toUpperCase() as 'GOOD' | 'ATTENTION' | 'CRITICAL',
      score: existingInspection?.checklist.battery.score || vehicle?.health.battery.score || 75,
      notes: existingInspection?.checklist.battery.notes || 'Terminal voltage: 12.6V resting. Cranking healthy.',
    },
    engineOil: {
      component: 'Engine Oil',
      status: (existingInspection?.checklist.engineOil.status || vehicle?.health.engineOil.status || 'Good').toUpperCase() as 'GOOD' | 'ATTENTION' | 'CRITICAL',
      score: existingInspection?.checklist.engineOil.score || vehicle?.health.engineOil.score || 55,
      notes: existingInspection?.checklist.engineOil.notes || 'Oil dark amber. Viscosity breakdown observed.',
    },
    suspension: {
      component: 'Suspension',
      status: (existingInspection?.checklist.suspension.status || vehicle?.health.suspension.status || 'Good').toUpperCase() as 'GOOD' | 'ATTENTION' | 'CRITICAL',
      score: existingInspection?.checklist.suspension.score || vehicle?.health.suspension.score || 90,
      notes: existingInspection?.checklist.suspension.notes || 'Bushes intact. Struts rebound with no knocking.',
    },
  });

  const [observations, setObservations] = useState(
    existingInspection?.overallObservations ||
      'Overall chassis condition is sound. Recommend engine oil service & brake pad check.'
  );

  const [odometerReading, setOdometerReading] = useState(vehicle?.mileage || 26500);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!request) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-slate-200">
        <p className="text-slate-500">Service request not found.</p>
        <button onClick={() => navigate('/advisor')} className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold">
          Back to Advisor Desk
        </button>
      </div>
    );
  }

  const handleStatusChange = (
    key: keyof typeof checklist,
    newStatus: 'GOOD' | 'ATTENTION' | 'CRITICAL'
  ) => {
    let newScore = 88;
    if (newStatus === 'ATTENTION') newScore = 62;
    if (newStatus === 'CRITICAL') newScore = 35;

    setChecklist((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        status: newStatus,
        score: newScore,
      },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedChecklist: Record<string, InspectionItem> = {
      Engine: { component: 'Engine', status: checklist.engine.status, notes: checklist.engine.notes },
      Brakes: { component: 'Brakes', status: checklist.brakes.status, notes: checklist.brakes.notes },
      Tyres: { component: 'Tyres', status: checklist.tyres.status, notes: checklist.tyres.notes },
      Battery: { component: 'Battery', status: checklist.battery.status, notes: checklist.battery.notes },
      Fluids: { component: 'Fluids', status: checklist.engineOil.status, notes: checklist.engineOil.notes },
      Suspension: { component: 'Suspension', status: checklist.suspension.status, notes: checklist.suspension.notes },
    };

    saveInspection(request.id, formattedChecklist, observations);
    setSavedSuccess(true);
    navigate(`/advisor/estimate/${request.id}`);
  };

  const componentIcons = {
    engine: Cog,
    brakes: Disc,
    tyres: Gauge,
    battery: BatteryCharging,
    engineOil: Droplet,
    suspension: Layers,
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/advisor')}
        className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Service Queue</span>
      </button>

      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded border border-indigo-200">
              {request.id}
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded bg-slate-100 text-slate-700">
              Stage: Digital Inspection
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
            Multi-Point Vehicle Inspection Check
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Vehicle: <strong>{request.vehicleName}</strong> ({request.vehicleNumber}) • Queue: {request.assignedQueue}
          </p>
        </div>

        <div className="text-right text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200">
          <div>Reported Problem:</div>
          <strong className="text-slate-800">{request.serviceCategory}</strong>
        </div>
      </div>

      {savedSuccess ? (
        <div className="bg-white p-8 rounded-2xl border border-emerald-300 shadow-lg text-center space-y-4 animate-in fade-in">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Digital Inspection Report Recorded!</h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            The vehicle health score has been updated in the Vehicle Health Center. You can now build the itemized parts and labor quotation.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              onClick={() => navigate(`/advisor/estimate/${request.id}`)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Proceed to Create Estimate</span>
            </button>
            <button
              onClick={() => navigate('/advisor')}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
            >
              Back to Queue
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Odometer and Verification Bar */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="w-full sm:w-1/2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Verified Odometer Mileage (km) *
              </label>
              <input
                type="number"
                required
                value={odometerReading}
                onChange={(e) => setOdometerReading(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div className="w-full sm:w-1/2 text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="font-semibold text-slate-800">Inspection Protocol: </span>
              Evaluate all 6 physical and diagnostic checkpoints to calibrate the customer vehicle health score.
            </div>
          </div>

          {/* 6 Component Checkpoint Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(Object.keys(checklist) as Array<keyof typeof checklist>).map((key) => {
              const item = checklist[key];
              const Icon = componentIcons[key];

              return (
                <div
                  key={key}
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-slate-100 rounded-xl text-indigo-600">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-sm">{item.component}</h3>
                    </div>

                    <span className="text-xs font-mono font-bold text-slate-600">
                      Score: {item.score}/100
                    </span>
                  </div>

                  {/* Status Toggle Buttons */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Wear & Integrity Assessment
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => handleStatusChange(key, 'GOOD')}
                        className={`py-1.5 px-2 rounded-lg text-xs font-bold border transition-all ${
                          item.status === 'GOOD'
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        GOOD (85%+)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(key, 'ATTENTION')}
                        className={`py-1.5 px-2 rounded-lg text-xs font-bold border transition-all ${
                          item.status === 'ATTENTION'
                            ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        ATTENTION
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(key, 'CRITICAL')}
                        className={`py-1.5 px-2 rounded-lg text-xs font-bold border transition-all ${
                          item.status === 'CRITICAL'
                            ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        CRITICAL
                      </button>
                    </div>
                  </div>

                  {/* Inspector Notes */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                      Technical Observation Notes
                    </label>
                    <input
                      type="text"
                      value={item.notes}
                      onChange={(e) =>
                        setChecklist((prev) => ({
                          ...prev,
                          [key]: { ...prev[key], notes: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Overall Observations */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              Overall Advisor Diagnostic Summary
            </label>
            <textarea
              rows={3}
              required
              value={observations}
              onChange={(e) => setObservations(e.target.value)}
              placeholder="Summary for customer estimate and technician briefing..."
              className="w-full p-3 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Submit Action */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => navigate('/advisor')}
              className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Digital Inspection Report</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
