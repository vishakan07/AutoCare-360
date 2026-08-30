import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import { SLABadge } from '../../components/common/SLABadge';
import {
  FileText,
  Search,
  Filter,
  PlusCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Eye,
} from 'lucide-react';

export const CustomerRequestsPage: React.FC = () => {
  const { serviceRequests, activeCustomerId } = useApp();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const myRequests = serviceRequests.filter((r) => r.customerId === activeCustomerId);

  const filteredRequests = myRequests.filter((req) => {
    const matchesSearch =
      req.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.vehicleName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.serviceCategory.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'ALL'
        ? true
        : statusFilter === 'ACTIVE'
        ? req.status !== 'COMPLETED' && req.status !== 'REJECTED'
        : req.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <FileText className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Service Requests</h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track all active service tickets, estimates waiting for approval, and completed repair jobs.
          </p>
        </div>

        <button
          onClick={() => navigate('/customer/book-service')}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Service Request</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by ID, Vehicle, or Category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 px-3 py-2 focus:outline-none w-full sm:w-auto"
          >
            <option value="ALL">All Statuses ({myRequests.length})</option>
            <option value="ACTIVE">Active in Workshop</option>
            <option value="WAITING FOR APPROVAL">Waiting Approval</option>
            <option value="IN SERVICE">In Service</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>
      </div>

      {/* Service Request Cards / Table */}
      {filteredRequests.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No Service Requests Found</h3>
          <p className="text-xs text-slate-500 mt-1">Try adjusting your search criteria or book a new service.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map((req) => {
            const isWaitingApproval = req.status === 'WAITING FOR APPROVAL';
            return (
              <div
                key={req.id}
                className={`bg-white rounded-2xl border p-5 sm:p-6 shadow-xs transition-all ${
                  isWaitingApproval
                    ? 'border-amber-300 ring-2 ring-amber-100 bg-amber-50/20'
                    : 'border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Left Column: ID, Vehicle & Category */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-extrabold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                        {req.id}
                      </span>
                      <StatusBadge status={req.status} />
                      <PriorityBadge priority={req.priority} />
                      <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {req.assignedQueue}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-slate-900">{req.vehicleName}</h3>
                      <p className="text-xs font-mono text-slate-500">{req.vehicleNumber} • {req.vehicleType}</p>
                    </div>

                    <p className="text-xs text-slate-600 max-w-2xl">
                      <strong>Issue:</strong> {req.problemDescription}
                    </p>
                  </div>

                  {/* Right Column: Dates, SLA & Action Buttons */}
                  <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100">
                    <SLABadge createdAt={req.createdAt} completedAt={req.completedAt} showDetails={true} />

                    <div className="flex items-center gap-2 mt-1">
                      {isWaitingApproval && (
                        <button
                          onClick={() => navigate(`/customer/estimate/${req.id}`)}
                          className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center gap-1.5 animate-pulse"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Review & Approve Estimate</span>
                        </button>
                      )}

                      <button
                        onClick={() => navigate(`/customer/tracking/${req.id}`)}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl transition-colors flex items-center gap-1.5"
                      >
                        <Clock className="w-3.5 h-3.5 text-blue-400" />
                        <span>Track Live Stage</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
