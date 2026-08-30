import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { VehicleType } from '../../types';
import { HealthScoreRing } from '../../components/common/HealthScoreRing';
import {
  Car,
  Plus,
  HeartPulse,
  Wrench,
  Calendar,
  Gauge,
  X,
  CheckCircle,
  Truck,
} from 'lucide-react';

export const MyVehiclesPage: React.FC = () => {
  const { vehicles, activeCustomerId, addVehicle } = useApp();
  const navigate = useNavigate();

  const myVehicles = vehicles.filter((v) => v.customerId === activeCustomerId);

  // Add Vehicle Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    vehicleNumber: '',
    brand: '',
    model: '',
    vehicleType: 'Light Vehicle' as VehicleType,
    year: new Date().getFullYear(),
    mileage: 25000,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.vehicleNumber || !formData.brand || !formData.model) return;

    addVehicle({
      vehicleNumber: formData.vehicleNumber,
      brand: formData.brand,
      model: formData.model,
      vehicleType: formData.vehicleType,
      year: Number(formData.year),
      mileage: Number(formData.mileage),
    });

    setIsModalOpen(false);
    setFormData({
      vehicleNumber: '',
      brand: '',
      model: '',
      vehicleType: 'Light Vehicle',
      year: new Date().getFullYear(),
      mileage: 25000,
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <Car className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">My Vehicles</h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Maintain your vehicle records, view digital health metrics, and book preventive repairs.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Vehicle</span>
        </button>
      </div>

      {/* Vehicle Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myVehicles.map((vehicle) => (
          <div
            key={vehicle.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
          >
            <div className="p-6">
              {/* Top Row: Type & Score */}
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg ${
                    vehicle.vehicleType === 'Heavy Vehicle'
                      ? 'bg-amber-100 text-amber-900 border border-amber-300'
                      : 'bg-blue-100 text-blue-900 border border-blue-300'
                  }`}
                >
                  {vehicle.vehicleType === 'Heavy Vehicle' ? (
                    <Truck className="w-3.5 h-3.5" />
                  ) : (
                    <Car className="w-3.5 h-3.5" />
                  )}
                  {vehicle.vehicleType}
                </span>

                <HealthScoreRing
                  score={vehicle.health.overallScore}
                  size={58}
                  strokeWidth={5}
                  showLabel={false}
                />
              </div>

              {/* Vehicle Title & License */}
              <div className="mt-3">
                <h3 className="text-lg font-bold text-slate-900 leading-tight">
                  {vehicle.brand} {vehicle.model}
                </h3>
                <p className="font-mono text-xs font-bold text-blue-600 bg-slate-100 px-2 py-0.5 rounded inline-block mt-1">
                  {vehicle.vehicleNumber}
                </p>
              </div>

              {/* Specs Breakdown */}
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5 text-slate-400" />
                  <span>{vehicle.mileage.toLocaleString()} km</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Model Year {vehicle.year}</span>
                </div>
                <div className="col-span-2 flex items-center gap-1.5 text-slate-500 pt-1 border-t border-slate-200/60">
                  <Wrench className="w-3.5 h-3.5 text-slate-400" />
                  <span>Last Serviced: {vehicle.lastServiceDate || 'Recent'}</span>
                </div>
              </div>

              {/* Health Breakdown Chips */}
              <div className="mt-4">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">
                  System Diagnostics
                </span>
                <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                  <div className="px-2 py-1 rounded bg-slate-100 text-slate-700 flex justify-between">
                    <span>Engine</span>
                    <span className="font-semibold">{vehicle.health.engine.status}</span>
                  </div>
                  <div className="px-2 py-1 rounded bg-slate-100 text-slate-700 flex justify-between">
                    <span>Brakes</span>
                    <span className="font-semibold">{vehicle.health.brakes.status}</span>
                  </div>
                  <div className="px-2 py-1 rounded bg-slate-100 text-slate-700 flex justify-between">
                    <span>Oil</span>
                    <span className="font-semibold">{vehicle.health.engineOil.status}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center gap-2">
              <button
                onClick={() => navigate(`/customer/health?vehicleId=${vehicle.id}`)}
                className="flex-1 py-2 px-3 bg-white hover:bg-blue-50 hover:text-blue-700 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
              >
                <HeartPulse className="w-3.5 h-3.5 text-rose-500" />
                <span>View Vehicle</span>
              </button>
              <button
                onClick={() => navigate(`/customer/book-service?vehicleId=${vehicle.id}`)}
                className="flex-1 py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>Book Service</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Vehicle Modal Dialog */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Add New Vehicle</h2>
                  <p className="text-xs text-slate-500">Register a new vehicle into AutoCare 360 fleet</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Vehicle Registration Number *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. KA-01-MJ-9999"
                  value={formData.vehicleNumber}
                  onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg uppercase font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Brand *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Hyundai / Tata / Toyota"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Model *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Creta / Nexon / Innova"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Vehicle Type *</label>
                  <select
                    value={formData.vehicleType}
                    onChange={(e) =>
                      setFormData({ ...formData, vehicleType: e.target.value as VehicleType })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="Light Vehicle">Light Vehicle (Sedan / SUV / Hatch)</option>
                    <option value="Heavy Vehicle">Heavy Vehicle (Truck / Bus / Hauler)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Manufacturing Year</label>
                  <input
                    type="number"
                    min="1995"
                    max={new Date().getFullYear()}
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Current Odometer Mileage (km) *</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.mileage}
                  onChange={(e) => setFormData({ ...formData, mileage: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="p-3 bg-blue-50 rounded-xl text-blue-900 flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-[11.5px] leading-relaxed">
                  Initial health baselines and automatic queue routing (Light vs Heavy) will be initialized automatically for this vehicle.
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-md"
                >
                  Save Vehicle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
