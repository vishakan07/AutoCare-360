import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { HealthStatus } from '../../types';
import { HealthScoreRing } from '../../components/common/HealthScoreRing';
import { HealthStatusBadge } from '../../components/common/StatusBadge';
import {
  HeartPulse,
  Car,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Wrench,
  BatteryCharging,
  Disc,
  Layers,
  Droplet,
  Cog,
  Gauge,
  Sparkles,
  ArrowRight,
  Info,
} from 'lucide-react';

export const VehicleHealthPage: React.FC = () => {
  const { vehicles, activeCustomerId } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const myVehicles = vehicles.filter((v) => v.customerId === activeCustomerId);
  const paramVehId = searchParams.get('vehicleId');

  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(() => {
    if (paramVehId && myVehicles.some((v) => v.id === paramVehId)) return paramVehId;
    return myVehicles[0]?.id || '';
  });

  useEffect(() => {
    if (paramVehId && myVehicles.some((v) => v.id === paramVehId)) {
      setSelectedVehicleId(paramVehId);
    }
  }, [paramVehId, myVehicles]);

  const currentVehicle = myVehicles.find((v) => v.id === selectedVehicleId) || myVehicles[0];

  if (!currentVehicle) {
    return (
      <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center">
        <Car className="w-12 h-12 text-slate-400 mx-auto mb-3" />
        <h2 className="text-lg font-bold text-slate-800">No Vehicles Registered</h2>
        <p className="text-xs text-slate-500 mt-1">Please add a vehicle first to view health diagnostics.</p>
        <button
          onClick={() => navigate('/customer/vehicles')}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold"
        >
          Add Vehicle
        </button>
      </div>
    );
  }

  const { health } = currentVehicle;

  const componentsConfig = [
    {
      name: 'Engine',
      icon: Cog,
      data: health.engine,
      category: 'Engine' as const,
      description: 'Cylinder compression, ECU sensor status, and combustion timing.',
    },
    {
      name: 'Brakes',
      icon: Disc,
      data: health.brakes,
      category: 'Brakes' as const,
      description: 'Pad friction lining thickness, rotor disc wear & fluid boiling point.',
    },
    {
      name: 'Tyres',
      icon: Gauge,
      data: health.tyres,
      category: 'Tyres' as const,
      description: 'Tread depth measurement, tire pressure monitoring & camber wear.',
    },
    {
      name: 'Battery',
      icon: BatteryCharging,
      data: health.battery,
      category: 'Battery' as const,
      description: 'Cranking amps, state-of-health (SOH) & terminal contact voltage.',
    },
    {
      name: 'Engine Oil',
      icon: Droplet,
      data: health.engineOil,
      category: 'Oil Change' as const,
      description: 'Viscosity grade, soot content, particle filter & interval threshold.',
    },
    {
      name: 'Suspension',
      icon: Layers,
      data: health.suspension,
      category: 'General Service' as const,
      description: 'Shock absorber damping rate, stabilizer bushes & steering linkages.',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
              <HeartPulse className="w-3.5 h-3.5" />
              Core Diagnostic Engine
            </span>
            <span className="text-xs text-slate-400">Rule-based Telemetry & Inspection Analysis</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Vehicle Health Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            Real-time mechanical health scores, component wear indicators, and predictive maintenance alerts.
          </p>
        </div>

        {/* Vehicle Switcher */}
        <div className="bg-slate-800/90 p-2 rounded-xl border border-slate-700 w-full sm:w-auto">
          <label className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block mb-1">
            Active Vehicle
          </label>
          <select
            value={currentVehicle.id}
            onChange={(e) => setSelectedVehicleId(e.target.value)}
            className="bg-slate-900 text-white font-bold text-xs px-3 py-2 rounded-lg border border-slate-700 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {myVehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.brand} {v.model} ({v.vehicleNumber}) - Score: {v.health.overallScore}%
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Health Metric Card & Rule Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 1/3: Overall Health Gauge */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Overall Diagnostic Score
              </span>
              <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                {currentVehicle.vehicleNumber}
              </span>
            </div>

            <div className="flex flex-col items-center py-4 text-center">
              <HealthScoreRing score={health.overallScore} size={130} strokeWidth={12} showLabel={false} />

              <h3 className="text-xl font-extrabold text-slate-900 mt-3">
                {currentVehicle.brand} {currentVehicle.model}
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                {currentVehicle.vehicleType} • {currentVehicle.mileage.toLocaleString()} km
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Last Inspection:</span>
                <span className="font-semibold text-slate-800">{currentVehicle.lastServiceDate || 'Recent'}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Total Mileage:</span>
                <span className="font-semibold text-slate-800">{currentVehicle.mileage.toLocaleString()} km</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Model Year:</span>
                <span className="font-semibold text-slate-800">{currentVehicle.year}</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={() => navigate(`/customer/book-service?vehicleId=${currentVehicle.id}`)}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-md"
            >
              <Wrench className="w-4 h-4" />
              <span>Book Comprehensive Service</span>
            </button>
          </div>
        </div>

        {/* Right 2/3: Rule-Based Maintenance Recommendations Box */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <h2 className="text-base font-bold text-slate-900">Recommended Maintenance</h2>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Generated via rule-based threshold analysis of odometer mileage and inspection reports.
                </p>
              </div>

              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-300">
                {health.recommendations.length} Action Items
              </span>
            </div>

            {/* Recommendations List */}
            <div className="mt-4 space-y-3">
              {health.recommendations.map((rec, index) => {
                // Determine relevant service category for direct prefill
                let targetCategory = 'General Service';
                if (rec.toLowerCase().includes('oil')) targetCategory = 'Oil Change';
                else if (rec.toLowerCase().includes('brake')) targetCategory = 'Brakes';
                else if (rec.toLowerCase().includes('battery')) targetCategory = 'Battery';
                else if (rec.toLowerCase().includes('tyre')) targetCategory = 'Tyres';
                else if (rec.toLowerCase().includes('engine')) targetCategory = 'Engine';

                return (
                  <div
                    key={index}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-blue-400 hover:shadow-xs transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">{rec}</h4>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Threshold trigger: Component wear condition or service interval reached.
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        navigate(
                          `/customer/book-service?vehicleId=${currentVehicle.id}&category=${encodeURIComponent(
                            targetCategory
                          )}&problem=${encodeURIComponent(rec)}`
                        )
                      }
                      className="px-3 py-1.5 bg-white hover:bg-blue-50 text-blue-600 hover:text-blue-700 border border-blue-200 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 self-end sm:self-auto shrink-0"
                    >
                      <span>Book for this</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rule engine transparency note */}
          <div className="mt-6 p-3 rounded-xl bg-slate-100 text-slate-600 text-[11.5px] flex items-start gap-2 border border-slate-200">
            <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>System Specification:</strong> AutoCare 360 uses deterministic diagnostic rules (e.g. Engine oil due interval &gt; 10,000 km, Brake lining &lt; 3mm, Battery voltage &lt; 12.2V) to calculate recommendations reliably without external cloud AI dependencies.
            </p>
          </div>
        </div>
      </div>

      {/* 6 Component Diagnostic Cards Grid */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Component Health Breakdown</h2>
            <p className="text-xs text-slate-500">
              Granular status for all 6 vehicle subsystems
            </p>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Status Legend: Good (Green) • Attention (Yellow) • Critical (Red) • Service Due (Orange)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {componentsConfig.map((comp) => {
            const Icon = comp.icon;
            const item = comp.data;

            const getScoreBg = (sc: number) => {
              if (sc >= 80) return 'bg-emerald-500';
              if (sc >= 60) return 'bg-amber-500';
              return 'bg-rose-500';
            };

            return (
              <div
                key={comp.name}
                className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-300 hover:shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-blue-600 shadow-2xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm">{comp.name}</h3>
                        <p className="text-[11px] text-slate-400">Subsystem #{comp.name.substring(0, 3)}</p>
                      </div>
                    </div>
                    <HealthStatusBadge status={item.status} />
                  </div>

                  <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                    {comp.description}
                  </p>

                  {/* Score Progress Bar */}
                  <div className="mt-4">
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-600">Integrity Index</span>
                      <span className="font-mono text-slate-900">{item.score} / 100</span>
                    </div>
                    <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getScoreBg(item.score)} transition-all duration-500`}
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>

                  {item.notes && (
                    <div className="mt-3 p-2 rounded-lg bg-white border border-slate-200 text-[11px] text-slate-600">
                      <span className="font-semibold text-slate-800">Inspection Note: </span>
                      {item.notes}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">Service Category: {comp.category}</span>
                  <button
                    onClick={() =>
                      navigate(
                        `/customer/book-service?vehicleId=${currentVehicle.id}&category=${encodeURIComponent(
                          comp.category
                        )}&problem=${encodeURIComponent(`${comp.name} inspection: ${item.notes || 'Routine check'}`)}`
                      )
                    }
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    Schedule <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
