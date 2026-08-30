import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { findBestTechnicianMatch } from '../../data/initialData';
import {
  UserCheck,
  ArrowLeft,
  Sparkles,
  Star,
  CheckCircle2,
  Car,
  Truck,
  Wrench,
  AlertCircle,
  Briefcase,
} from 'lucide-react';

export const AdvisorAssignPage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const { serviceRequests, technicians, assignTechnician, autoAssignBestTechnician } = useApp();

  const request = serviceRequests.find((r) => r.id === serviceId) || serviceRequests[0];

  const [selectedTechId, setSelectedTechId] = useState<string>(() => {
    if (!request) return '';
    const best = findBestTechnicianMatch(technicians, request.serviceCategory, request.vehicleType);
    return best?.id || technicians[0]?.id || '';
  });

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

  const bestMatch = findBestTechnicianMatch(technicians, request.serviceCategory, request.vehicleType);

  const handleManualAssign = () => {
    if (!selectedTechId) return;
    assignTechnician(request.id, selectedTechId);
    navigate('/advisor');
  };

  const handleAutoAssign = () => {
    autoAssignBestTechnician(request.id);
    navigate('/advisor');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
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
            <span className="text-xs font-bold px-2.5 py-1 rounded bg-emerald-100 text-emerald-800">
              Estimate Approved
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
            Assign Specialist Technician
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Dispatch vehicle to a certified workshop bay based on vehicle class and technical skill matrix.
          </p>
        </div>

        <button
          onClick={handleAutoAssign}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          <span>Auto-Match Best Specialist</span>
        </button>
      </div>

      {/* Ticket Details Bar */}
      <div className="p-4 bg-slate-900 text-white rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div>
          <span className="text-slate-400 block text-[10.5px]">Vehicle Details:</span>
          <span className="font-bold text-white text-sm">
            {request.vehicleName} ({request.vehicleNumber})
          </span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10.5px]">Chassis Class:</span>
          <span className="font-semibold text-blue-300">{request.vehicleType}</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10.5px]">Required Skill Scope:</span>
          <span className="font-semibold text-emerald-300">{request.serviceCategory}</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10.5px]">Customer:</span>
          <span className="font-semibold text-slate-200">{request.customerName}</span>
        </div>
      </div>

      {/* Best Match Suggestion Callout */}
      {bestMatch && (
        <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 p-5 rounded-2xl border border-indigo-200 shadow-xs flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-3 bg-indigo-600 text-white rounded-xl shadow-xs">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider block">
                Rule Matching Algorithm Recommendation
              </span>
              <h3 className="font-extrabold text-slate-900 text-sm">
                {bestMatch.name} (★{bestMatch.rating})
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Exact domain match for <strong>{request.serviceCategory}</strong> • Workload: {bestMatch.activeWorkload} active job(s)
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setSelectedTechId(bestMatch.id);
              assignTechnician(request.id, bestMatch.id);
              navigate('/advisor');
            }}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs whitespace-nowrap"
          >
            Assign {bestMatch.name.split(' ')[0]}
          </button>
        </div>
      )}

      {/* Technician Selection Cards */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          All Workshop Technicians ({technicians.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {technicians.map((tech) => {
            const isSelected = selectedTechId === tech.id;
            const isAvailable = tech.status === 'Available';

            return (
              <div
                key={tech.id}
                onClick={() => setSelectedTechId(tech.id)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-blue-50/60 border-blue-500 ring-2 ring-blue-400 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 text-sm">{tech.name}</h4>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isAvailable
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {tech.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-amber-500 font-bold mt-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{tech.rating} / 5.0</span>
                        <span className="text-slate-400 font-normal text-[11px] ml-1">
                          ({tech.activeWorkload} active job)
                        </span>
                      </div>
                    </div>

                    <input
                      type="radio"
                      name="techSelect"
                      checked={isSelected}
                      onChange={() => setSelectedTechId(tech.id)}
                      className="w-4 h-4 text-blue-600 mt-1"
                    />
                  </div>

                  {/* Skills badges */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tech.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
                          skill.toLowerCase().includes(request.serviceCategory.toLowerCase()) ||
                          (request.vehicleType === 'Heavy Vehicle' && skill.includes('Heavy'))
                            ? 'bg-indigo-100 text-indigo-800 font-bold border border-indigo-200'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500">
                  <span>Specialist Bay #{tech.id.replace('TECH-', '')}</span>
                  <span className="text-blue-600 font-semibold">{tech.phone}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Confirm Button */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => navigate('/advisor')}
          className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl text-xs font-bold"
        >
          Cancel
        </button>
        <button
          onClick={handleManualAssign}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2"
        >
          <UserCheck className="w-4 h-4" />
          <span>Confirm Technician Assignment</span>
        </button>
      </div>
    </div>
  );
};
