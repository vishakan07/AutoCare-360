import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { HealthScoreRing } from '../../components/common/HealthScoreRing';
import { StatusBadge } from '../../components/common/StatusBadge';
import { SLABadge } from '../../components/common/SLABadge';
import {
  Car,
  Clock,
  CheckCircle2,
  AlertTriangle,
  PlusCircle,
  HeartPulse,
  ArrowRight,
  Wrench,
  FileText,
  Calendar,
  Sparkles,
} from 'lucide-react';

export const CustomerDashboard: React.FC = () => {
  const { customers, activeCustomerId, vehicles, serviceRequests, serviceHistory } = useApp();
  const navigate = useNavigate();

  const customer = customers.find((c) => c.id === activeCustomerId) || customers[0];
  const myVehicles = vehicles.filter((v) => v.customerId === customer.id);
  const myRequests = serviceRequests.filter((r) => r.customerId === customer.id);
  const activeRequests = myRequests.filter((r) => r.status !== 'COMPLETED' && r.status !== 'REJECTED');
  const completedRequests = myRequests.filter((r) => r.status === 'COMPLETED');

  // Average vehicle health score
  const avgHealthScore =
    myVehicles.length > 0
      ? Math.round(myVehicles.reduce((sum, v) => sum + v.health.overallScore, 0) / myVehicles.length)
      : 85;

  // Upcoming maintenance recommendations from all customer vehicles
  const allRecommendations = myVehicles.flatMap((v) =>
    v.health.recommendations.map((rec) => ({ vehicle: v, rec }))
  );

  return (
    <div className="space-y-4">
      {/* High Density KPI Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Card 1: Registered Vehicles */}
        <div
          onClick={() => navigate('/customer/vehicles')}
          className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs hover:border-blue-400 cursor-pointer transition-all"
        >
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">My Fleet</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-slate-800 leading-none">{myVehicles.length}</p>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
              Active Vehicles
            </span>
          </div>
        </div>

        {/* Card 2: Active Workshop Queue */}
        <div
          onClick={() => navigate('/customer/requests')}
          className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs hover:border-amber-400 cursor-pointer transition-all"
        >
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">In Workshop</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-slate-800 leading-none">{activeRequests.length}</p>
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
              Live Progress
            </span>
          </div>
        </div>

        {/* Card 3: Completed Services */}
        <div
          onClick={() => navigate('/customer/history')}
          className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs hover:border-emerald-400 cursor-pointer transition-all"
        >
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Completed History</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-slate-800 leading-none">{completedRequests.length + 1}</p>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
              Verified
            </span>
          </div>
        </div>

        {/* Card 4: Fleet Health Index */}
        <div
          onClick={() => navigate('/customer/health')}
          className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs hover:border-blue-400 cursor-pointer transition-all"
        >
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Fleet Health</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-slate-800 leading-none">
              {avgHealthScore}<span className="text-xs text-slate-400 font-normal">/100</span>
            </p>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
              Good
            </span>
          </div>
        </div>
      </div>

      {/* Active Service Requests Section */}
      <div className="bg-white rounded-lg p-4 border border-slate-200 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <h2 className="text-xs sm:text-sm font-bold text-slate-800">Active Service Tracker</h2>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full">
              {activeRequests.length} Live
            </span>
          </div>
          <button
            onClick={() => navigate('/customer/requests')}
            className="text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            All Requests ({myRequests.length})
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {activeRequests.length === 0 ? (
          <div className="py-6 text-center border border-dashed border-slate-200 rounded-lg bg-slate-50/50">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-1.5" />
            <p className="text-xs font-semibold text-slate-700">No active repair tickets</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              All your vehicles are running smoothly. Book an intake appointment anytime.
            </p>
            <button
              onClick={() => navigate('/customer/book-service')}
              className="mt-3 px-3 py-1.5 bg-blue-600 text-white rounded text-xs font-bold hover:bg-blue-700 transition-colors"
            >
              + Book Service
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {activeRequests.map((req) => {
              const isWaitingApproval = req.status === 'WAITING FOR APPROVAL';
              return (
                <div
                  key={req.id}
                  className={`p-3.5 rounded-lg border transition-all ${
                    isWaitingApproval
                      ? 'border-amber-300 bg-amber-50/20 ring-1 ring-amber-300'
                      : 'border-slate-200 bg-slate-50/40 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-xs font-bold text-blue-600 bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200">
                          {req.id}
                        </span>
                        <StatusBadge status={req.status} size="sm" />
                      </div>
                      <h3 className="font-bold text-slate-900 mt-1.5 text-xs sm:text-sm">{req.vehicleName}</h3>
                      <p className="text-[11px] font-mono text-slate-500">{req.vehicleNumber}</p>
                    </div>

                    <SLABadge createdAt={req.createdAt} />
                  </div>

                  <div className="mt-2 text-[11px] text-slate-600 bg-white p-2 rounded border border-slate-200">
                    <span className="font-semibold text-slate-700">Category: </span>
                    {req.serviceCategory} • {req.problemDescription}
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
                    <div className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      Pref: {req.preferredDate}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {isWaitingApproval ? (
                        <button
                          onClick={() => navigate(`/customer/estimate/${req.id}`)}
                          className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded shadow-xs transition-all flex items-center gap-1"
                        >
                          <FileText className="w-3 h-3" />
                          Review Estimate
                        </button>
                      ) : (
                        <button
                          onClick={() => navigate(`/customer/tracking/${req.id}`)}
                          className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded transition-colors flex items-center gap-1"
                        >
                          <Clock className="w-3 h-3 text-blue-400" />
                          Live Tracking
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Two Columns: Registered Vehicles and Health Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Vehicles list */}
        <div className="lg:col-span-2 bg-white rounded-lg p-4 border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-slate-800">My Registered Vehicles</h2>
              <p className="text-[10.5px] text-slate-500">Live health telemetry and odometer records</p>
            </div>
            <button
              onClick={() => navigate('/customer/vehicles')}
              className="text-[11px] font-bold text-blue-600 hover:underline"
            >
              Manage Fleet
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {myVehicles.map((veh) => (
              <div
                key={veh.id}
                onClick={() => navigate(`/customer/health?vehicleId=${veh.id}`)}
                className="p-3 rounded-lg border border-slate-200 hover:border-blue-400 transition-all cursor-pointer bg-slate-50/40 hover:bg-white flex flex-col justify-between"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-700 uppercase">
                      {veh.vehicleType}
                    </span>
                    <h3 className="font-bold text-slate-900 mt-1 text-xs sm:text-sm">{veh.brand} {veh.model}</h3>
                    <p className="font-mono text-[11px] text-slate-500">{veh.vehicleNumber}</p>
                  </div>
                  <HealthScoreRing score={veh.health.overallScore} size={52} strokeWidth={5} showLabel={false} />
                </div>

                <div className="mt-3 pt-2 border-t border-slate-200 text-[11px] text-slate-600 flex items-center justify-between">
                  <span>Odometer: {veh.mileage.toLocaleString()} km</span>
                  <span className="text-blue-600 font-bold flex items-center gap-0.5">
                    Inspect <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* High Density Recommendations Card */}
        <div className="bg-[#0F172A] rounded-lg p-4 text-white border border-slate-800 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 border-b border-slate-800 pb-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Health System Insights</h3>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed mb-3">
              Automated maintenance rules calculated from component wear and service intervals.
            </p>

            <div className="space-y-2">
              {allRecommendations.slice(0, 3).map((item, idx) => (
                <div
                  key={idx}
                  className="p-2 rounded bg-slate-800/80 border border-slate-700/80 text-xs text-slate-200"
                >
                  <div className="font-bold text-blue-400 text-[10px] mb-0.5">
                    {item.vehicle.brand} {item.vehicle.model} ({item.vehicle.vehicleNumber})
                  </div>
                  <div className="flex items-start gap-1 text-[11px]">
                    <Wrench className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
                    <span>{item.rec}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => navigate('/customer/health')}
            className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-bold transition-colors text-center shadow-xs"
          >
            Open Health Center
          </button>
        </div>
      </div>
    </div>
  );
};

