import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import { SLABadge } from '../../components/common/SLABadge';
import {
  Layers,
  Car,
  Truck,
  ArrowRight,
  ClipboardList,
  FileText,
  UserCheck,
  Sparkles,
  Search,
} from 'lucide-react';

export const AdvisorQueuePage: React.FC = () => {
  const { serviceRequests, autoAssignBestTechnician } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'LightVehicleQueue' | 'HeavyVehicleQueue'>('LightVehicleQueue');
  const [search, setSearch] = useState('');

  const lightRequests = serviceRequests.filter((r) => r.assignedQueue === 'LightVehicleQueue');
  const heavyRequests = serviceRequests.filter((r) => r.assignedQueue === 'HeavyVehicleQueue');

  const currentList = activeTab === 'LightVehicleQueue' ? lightRequests : heavyRequests;
  const filteredList = currentList.filter(
    (r) =>
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.vehicleName.toLowerCase().includes(search.toLowerCase()) ||
      r.vehicleNumber.toLowerCase().includes(search.toLowerCase()) ||
      r.customerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <Layers className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Vehicle Type Queues</h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Dedicated triage pipelines separated by vehicle chassis class and workshop bay capacity.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search within queue..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      {/* 2 Main Queue Cards with Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Light Vehicle Queue Card */}
        <div
          onClick={() => setActiveTab('LightVehicleQueue')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
            activeTab === 'LightVehicleQueue'
              ? 'bg-blue-50/60 border-blue-500 ring-2 ring-blue-400 shadow-sm'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div className="p-3 bg-blue-600 text-white rounded-xl shadow-xs">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Light Vehicle Queue</h3>
              <p className="text-xs text-slate-500 mt-0.5">Sedans, SUVs, Hatchbacks, Crossovers</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-blue-700">{lightRequests.length}</span>
            <span className="text-xs text-slate-400 block font-semibold">Active Jobs</span>
          </div>
        </div>

        {/* Heavy Vehicle Queue Card */}
        <div
          onClick={() => setActiveTab('HeavyVehicleQueue')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
            activeTab === 'HeavyVehicleQueue'
              ? 'bg-amber-50/60 border-amber-500 ring-2 ring-amber-400 shadow-sm'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div className="p-3 bg-amber-600 text-white rounded-xl shadow-xs">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Heavy Vehicle Queue</h3>
              <p className="text-xs text-slate-500 mt-0.5">Commercial Trucks, Buses, Industrial Haulers</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-amber-700">{heavyRequests.length}</span>
            <span className="text-xs text-slate-400 block font-semibold">Active Jobs</span>
          </div>
        </div>
      </div>

      {/* Queue List Cards */}
      <div className="space-y-3">
        {filteredList.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
            No vehicles currently in this queue.
          </div>
        ) : (
          filteredList.map((req) => (
            <div
              key={req.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-slate-300 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
                    {req.id}
                  </span>
                  <StatusBadge status={req.status} />
                  <PriorityBadge priority={req.priority} />
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900">{req.vehicleName}</h3>
                  <p className="text-xs font-mono text-slate-500">
                    {req.vehicleNumber} • Cust: {req.customerName} ({req.customerPhone})
                  </p>
                </div>

                <p className="text-xs text-slate-600">
                  <strong>Service:</strong> {req.serviceCategory} — {req.problemDescription}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100">
                <SLABadge createdAt={req.createdAt} completedAt={req.completedAt} />

                <div className="flex items-center gap-2">
                  {req.status === 'NEW' && (
                    <button
                      onClick={() => navigate(`/advisor/inspection/${req.id}`)}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5"
                    >
                      <ClipboardList className="w-3.5 h-3.5" />
                      <span>Perform Inspection</span>
                    </button>
                  )}

                  {req.status === 'INSPECTION' && (
                    <button
                      onClick={() => navigate(`/advisor/estimate/${req.id}`)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Create Estimate</span>
                    </button>
                  )}

                  {req.status === 'APPROVED' && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => autoAssignBestTechnician(req.id)}
                        className="px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-xl font-bold text-xs flex items-center gap-1"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Auto-Assign</span>
                      </button>
                      <button
                        onClick={() => navigate(`/advisor/assign/${req.id}`)}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Assign Tech</span>
                      </button>
                    </div>
                  )}

                  {(req.status === 'ASSIGNED' || req.status === 'IN SERVICE' || req.status === 'QUALITY CHECK') && (
                    <button
                      onClick={() => navigate(`/customer/tracking/${req.id}`)}
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-xs transition-colors"
                    >
                      Track Bay
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
