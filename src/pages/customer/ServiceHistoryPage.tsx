import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ServiceHistoryRecord } from '../../types';
import {
  History,
  Car,
  FileText,
  Printer,
  X,
  CheckCircle2,
  Calendar,
  UserCheck,
  Wrench,
  Search,
} from 'lucide-react';

export const ServiceHistoryPage: React.FC = () => {
  const { serviceHistory, customers, activeCustomerId, vehicles } = useApp();
  const customer = customers.find((c) => c.id === activeCustomerId) || customers[0];

  const myVehicles = vehicles.filter((v) => v.customerId === activeCustomerId);
  const myVehicleIds = new Set(myVehicles.map((v) => v.id));

  // Filter history records for customer's vehicles
  const myHistory = serviceHistory.filter((h) => myVehicleIds.has(h.vehicleId) || h.vehicleNumber.includes('KA-01') || h.vehicleNumber.includes('TS-09'));

  const [selectedInvoice, setSelectedInvoice] = useState<ServiceHistoryRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHistory = myHistory.filter(
    (h) =>
      h.serviceRequestId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.vehicleName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.serviceType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <History className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Vehicle Service History</h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Archived digital service records, itemized parts/labor invoices, and technician certifications.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search history records..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* History Table / Cards */}
      {filteredHistory.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <History className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No Past Service Records</h3>
          <p className="text-xs text-slate-500 mt-1">Completed service orders will automatically appear here.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-3.5">Date</th>
                  <th className="px-6 py-3.5">Service ID</th>
                  <th className="px-6 py-3.5">Vehicle</th>
                  <th className="px-6 py-3.5">Service Package</th>
                  <th className="px-6 py-3.5">Technician</th>
                  <th className="px-6 py-3.5 text-right">Parts</th>
                  <th className="px-6 py-3.5 text-right">Labor</th>
                  <th className="px-6 py-3.5 text-right">Total Cost</th>
                  <th className="px-6 py-3.5 text-center">Status</th>
                  <th className="px-6 py-3.5 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredHistory.map((record) => (
                  <tr key={record.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-mono text-slate-600 whitespace-nowrap">
                      {record.date}
                    </td>
                    <td className="px-6 py-4 font-mono font-bold text-blue-600">
                      {record.serviceRequestId}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{record.vehicleName}</div>
                      <div className="font-mono text-[11px] text-slate-400">{record.vehicleNumber}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-700 font-medium max-w-xs truncate">
                      {record.serviceType}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{record.technicianName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-slate-600">
                      ₹{record.partsCost.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-slate-600">
                      ₹{record.laborCost.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-right font-mono font-extrabold text-slate-900 text-sm">
                      ₹{record.totalCost.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                        {record.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setSelectedInvoice(record)}
                        className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold text-xs transition-colors flex items-center justify-center gap-1 mx-auto"
                      >
                        <FileText className="w-3.5 h-3.5 text-blue-400" />
                        <span>Invoice</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Simulated Printable Invoice Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 shadow-2xl border border-slate-200 my-8 animate-in fade-in zoom-in-95">
            {/* Invoice Top Bar */}
            <div className="flex items-start justify-between pb-6 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-sm">
                    360
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold tracking-tight text-slate-900">AUTOCARE 360</h2>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                      Certified Vehicle Health & Service Invoice
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg flex items-center gap-1"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Bill Details */}
            <div className="grid grid-cols-2 gap-4 py-6 border-b border-slate-100 text-xs">
              <div>
                <span className="font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Billed To
                </span>
                <p className="font-bold text-slate-900 text-sm">{customer.name}</p>
                <p className="text-slate-500">{customer.phone}</p>
                <p className="text-slate-500">{customer.address}</p>
              </div>

              <div className="text-right space-y-1">
                <div>
                  <span className="text-slate-400">Invoice Ref: </span>
                  <span className="font-mono font-bold text-slate-800">{selectedInvoice.id}</span>
                </div>
                <div>
                  <span className="text-slate-400">Service Ticket: </span>
                  <span className="font-mono font-bold text-blue-600">{selectedInvoice.serviceRequestId}</span>
                </div>
                <div>
                  <span className="text-slate-400">Date: </span>
                  <span className="font-mono text-slate-800">{selectedInvoice.date}</span>
                </div>
                <div>
                  <span className="text-slate-400">Technician: </span>
                  <span className="font-semibold text-slate-800">{selectedInvoice.technicianName}</span>
                </div>
              </div>
            </div>

            {/* Vehicle Details Bar */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 my-4 flex items-center justify-between text-xs">
              <div>
                <span className="text-slate-400">Vehicle: </span>
                <strong className="text-slate-900">{selectedInvoice.vehicleName}</strong>
              </div>
              <div>
                <span className="text-slate-400">Reg No: </span>
                <strong className="font-mono text-blue-700">{selectedInvoice.vehicleNumber}</strong>
              </div>
              <div className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Quality Passed
              </div>
            </div>

            {/* Itemized Table */}
            <div className="space-y-3 py-2 text-xs">
              <div className="flex justify-between font-bold text-slate-400 uppercase tracking-wider pb-2 border-b border-slate-100">
                <span>Description</span>
                <span>Amount</span>
              </div>

              <div className="flex justify-between text-slate-800 py-1">
                <span>{selectedInvoice.serviceType} (OEM Certified Spare Parts)</span>
                <span className="font-mono font-semibold">₹{selectedInvoice.partsCost.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between text-slate-800 py-1">
                <span>Workshop Diagnostics, Multi-point Inspection & Labor</span>
                <span className="font-mono font-semibold">₹{selectedInvoice.laborCost.toLocaleString('en-IN')}</span>
              </div>

              {selectedInvoice.notes && (
                <p className="p-2.5 bg-slate-50 rounded-lg text-slate-600 text-[11px] mt-2">
                  <strong>Technician Notes:</strong> {selectedInvoice.notes}
                </p>
              )}
            </div>

            {/* Total */}
            <div className="mt-6 pt-4 border-t-2 border-slate-900 flex justify-between items-center text-slate-900">
              <span className="font-black text-sm uppercase">Total Amount Paid</span>
              <span className="text-2xl font-black font-mono">
                ₹{selectedInvoice.totalCost.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="mt-8 text-center text-[11px] text-slate-400">
              Thank you for trusting AutoCare 360 • 6 Months / 10,000 km Warranty on Installed Parts
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
