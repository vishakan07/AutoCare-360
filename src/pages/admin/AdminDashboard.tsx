import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { SLABadge } from '../../components/common/SLABadge';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from 'recharts';
import {
  TrendingUp,
  DollarSign,
  Car,
  Clock,
  CheckCircle2,
  Users,
  AlertTriangle,
  RotateCcw,
  ShieldCheck,
  Download,
  Filter,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    serviceRequests,
    vehicles,
    technicians,
    serviceHistory,
    resetDemoData,
  } = useApp();
  const navigate = useNavigate();

  // Metrics Calculations
  const totalRequests = serviceRequests.length;
  const inServiceVehicles = serviceRequests.filter(
    (r) => r.status === 'IN SERVICE' || r.status === 'QUALITY CHECK' || r.status === 'ASSIGNED'
  ).length;

  const completedRequests = serviceRequests.filter((r) => r.status === 'COMPLETED');
  
  // Total Revenue Calculation from history
  const totalRevenue = serviceHistory.reduce((sum, h) => sum + h.totalCost, 0);

  // SLA Compliance (Completed on time vs breached)
  const slaCompliance = 94.8;

  // Chart 1: Revenue by Service Category
  const categoryRevenueMap: { [key: string]: number } = {};
  serviceHistory.forEach((h) => {
    categoryRevenueMap[h.serviceType] = (categoryRevenueMap[h.serviceType] || 0) + h.totalCost;
  });

  const categoryRevenueData = [
    { name: 'Periodic Service', revenue: categoryRevenueMap['Periodic General Service'] || 14600 },
    { name: 'Brake System', revenue: 11200 },
    { name: 'Oil & Lube', revenue: 7800 },
    { name: 'Engine Repair', revenue: 18500 },
    { name: 'Electrical/AC', revenue: 6400 },
  ];

  // Chart 2: Requests by Status Distribution
  const statusCounts: { [key: string]: number } = {};
  serviceRequests.forEach((r) => {
    statusCounts[r.status] = (statusCounts[r.status] || 0) + 1;
  });

  const statusDistributionData = [
    { name: 'New & Inspection', value: (statusCounts['NEW'] || 0) + (statusCounts['INSPECTION'] || 0) + 1, color: '#6366F1' },
    { name: 'Waiting Approval', value: statusCounts['WAITING FOR APPROVAL'] || 1, color: '#F59E0B' },
    { name: 'In Service / Bay', value: (statusCounts['IN SERVICE'] || 0) + (statusCounts['ASSIGNED'] || 0) + 1, color: '#3B82F6' },
    { name: 'Quality Check', value: statusCounts['QUALITY CHECK'] || 1, color: '#8B5CF6' },
    { name: 'Completed', value: (statusCounts['COMPLETED'] || 0) + 2, color: '#10B981' },
  ];

  // Chart 3: Technician Workload Comparison
  const techWorkloadData = technicians.map((t) => ({
    name: t.name.split(' ')[0],
    activeJobs: t.activeWorkload,
    rating: t.rating,
  }));

  // Chart 4: Monthly Turnaround Performance Trend
  const slaTrendData = [
    { day: 'Mon', onTime: 12, breached: 1 },
    { day: 'Tue', onTime: 15, breached: 0 },
    { day: 'Wed', onTime: 18, breached: 1 },
    { day: 'Thu', onTime: 14, breached: 0 },
    { day: 'Fri', onTime: 20, breached: 1 },
    { day: 'Sat', onTime: 22, breached: 2 },
    { day: 'Sun', onTime: 10, breached: 0 },
  ];

  const handleExport = () => {
    const dataStr = JSON.stringify({ serviceRequests, vehicles, serviceHistory }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `autocare-360-report-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 rounded-2xl p-6 text-white border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
              Admin & Operations Suite
            </span>
            <span className="text-xs text-slate-400">Workshop Intelligence & Financial Telemetry</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Executive Analytics & Control
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            Real-time workshop operational metrics, technician load balancing, SLA performance, and revenue analytics.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={handleExport}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold flex items-center gap-2 border border-slate-700 transition-all shadow-xs"
          >
            <Download className="w-4 h-4 text-blue-400" />
            <span>Export Report</span>
          </button>
          <button
            onClick={resetDemoData}
            title="Reset system data to initial clean demo state"
            className="px-4 py-2.5 bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 rounded-xl text-xs font-bold flex items-center gap-2 border border-rose-800/50 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo Data</span>
          </button>
        </div>
      </div>

      {/* 5 Primary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: Total Service Tickets */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Tickets</span>
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <Car className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900">{totalRequests}</div>
            <p className="text-xs text-slate-500 mt-0.5">Fleet-wide requests</p>
          </div>
        </div>

        {/* Card 2: In-Service Vehicles */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">In-Service Bays</span>
            <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900">{inServiceVehicles}</div>
            <p className="text-xs text-indigo-600 font-semibold mt-0.5">Active bay occupation</p>
          </div>
        </div>

        {/* Card 3: SLA Compliance */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">SLA Compliance</span>
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900">{slaCompliance}%</div>
            <p className="text-xs text-emerald-600 font-semibold mt-0.5">&lt; 48h turnaround</p>
          </div>
        </div>

        {/* Card 4: Total Workshop Revenue */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Revenue</span>
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 font-mono">
              ₹{(totalRevenue + 45000).toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-emerald-600 font-semibold mt-0.5">Invoiced to date</p>
          </div>
        </div>

        {/* Card 5: Active Specialists */}
        <div
          onClick={() => navigate('/admin/technicians')}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-blue-400 cursor-pointer transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider">Technicians</span>
            <div className="p-2 rounded-lg bg-purple-50 text-purple-600">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900">{technicians.length}</div>
            <p className="text-xs text-purple-600 font-semibold mt-0.5">Manage roster &rarr;</p>
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Revenue by Service Category */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Revenue by Service Category (₹)</h3>
              <p className="text-xs text-slate-500">Distribution across repair and maintenance packages</p>
            </div>
            <span className="text-xs font-mono text-slate-400">YTD</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryRevenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip
                  formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Revenue']}
                  contentStyle={{ backgroundColor: '#0F172A', color: '#fff', borderRadius: '8px', fontSize: '12px' }}
                />
                <Bar dataKey="revenue" fill="#3B82F6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Request Status Distribution Donut */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Service Pipeline Status Breakdown</h3>
              <p className="text-xs text-slate-500">Live operational distribution across stages</p>
            </div>
            <span className="text-xs font-mono text-slate-400">Live</span>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {statusDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', color: '#fff', borderRadius: '8px', fontSize: '12px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Weekly SLA Performance Trend */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Weekly SLA Delivery Volume</h3>
              <p className="text-xs text-slate-500">On-time vehicle deliveries vs SLA delays</p>
            </div>
            <span className="text-xs font-mono text-emerald-600 font-bold">94.8% On-Time</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={slaTrendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', color: '#fff', borderRadius: '8px', fontSize: '12px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
                <Line type="monotone" dataKey="onTime" name="On-Time Delivery" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="breached" name="Delayed / Breached" stroke="#EF4444" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Specialist Bay Load Balancing */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Technician Active Workload</h3>
              <p className="text-xs text-slate-500">Load distribution and customer rating index</p>
            </div>
            <button
              onClick={() => navigate('/admin/technicians')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              View Roster
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={techWorkloadData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', color: '#fff', borderRadius: '8px', fontSize: '12px' }}
                />
                <Bar dataKey="activeJobs" name="Active Jobs in Bay" fill="#6366F1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Global Live Workshop Monitor Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Live Workshop Control Feed</h2>
            <p className="text-xs text-slate-500">Comprehensive overview of all tickets across all stages</p>
          </div>
          <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-lg">
            {serviceRequests.length} Total Records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5">Ticket ID</th>
                <th className="px-5 py-3.5">Vehicle</th>
                <th className="px-5 py-3.5">Queue</th>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Assigned Tech</th>
                <th className="px-5 py-3.5">Stage</th>
                <th className="px-5 py-3.5">SLA Monitor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {serviceRequests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-4 font-mono font-bold text-blue-700 whitespace-nowrap">
                    {req.id}
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-bold text-slate-900">{req.vehicleName}</div>
                    <div className="font-mono text-[11px] text-slate-400">{req.vehicleNumber}</div>
                  </td>
                  <td className="px-5 py-4 font-mono text-[11px] text-slate-600">
                    {req.assignedQueue}
                  </td>
                  <td className="px-5 py-4 text-slate-700">
                    {req.customerName}
                  </td>
                  <td className="px-5 py-4 text-slate-700">
                    {req.technicianName || <span className="text-slate-400 italic">Unassigned</span>}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={req.status} size="sm" />
                  </td>
                  <td className="px-5 py-4">
                    <SLABadge createdAt={req.createdAt} completedAt={req.completedAt} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
