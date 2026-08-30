import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Technician } from '../../types';
import {
  Users,
  Plus,
  Star,
  Phone,
  Wrench,
  CheckCircle2,
  Clock,
  X,
  Search,
  Briefcase,
  Layers,
} from 'lucide-react';

export const AdminTechniciansPage: React.FC = () => {
  const { technicians, addTechnician, updateTechnicianStatus } = useApp();

  const [search, setSearch] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTech, setNewTech] = useState({
    name: '',
    phone: '+91 98765 00000',
    skills: 'Engine, Brakes, Transmission',
    status: 'Available' as 'Available' | 'In Service',
    rating: 4.8,
  });

  const filteredTechnicians = technicians.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  );

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTech.name) return;

    addTechnician({
      name: newTech.name,
      phone: newTech.phone,
      skills: newTech.skills.split(',').map((s) => s.trim()),
      status: newTech.status,
      rating: Number(newTech.rating),
    });

    setIsAddModalOpen(false);
    setNewTech({
      name: '',
      phone: '+91 98765 00000',
      skills: 'Engine, Brakes, Transmission',
      status: 'Available',
      rating: 4.8,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-purple-50 text-purple-600 rounded-xl">
              <Users className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Workshop Technicians Roster</h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage certified technicians, skills matrix, bay assignments, and workload distribution.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Technician</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by name, skill, or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <span className="text-xs text-slate-500 font-semibold hidden sm:inline">
          {filteredTechnicians.length} Active Specialists
        </span>
      </div>

      {/* Technicians Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTechnicians.map((tech) => {
          const isAvailable = tech.status === 'Available';
          return (
            <div
              key={tech.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {tech.id}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base mt-2">{tech.name}</h3>
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-1">
                      <Phone className="w-3.5 h-3.5" />
                      <span>{tech.phone}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <button
                      onClick={() =>
                        updateTechnicianStatus(
                          tech.id,
                          isAvailable ? 'In Service' : 'Available'
                        )
                      }
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full transition-colors ${
                        isAvailable
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                      }`}
                    >
                      {tech.status} (Click to toggle)
                    </button>
                    <div className="flex items-center gap-1 text-xs text-amber-500 font-bold mt-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{tech.rating} / 5.0</span>
                    </div>
                  </div>
                </div>

                {/* Skills Chips */}
                <div className="mt-4">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                    Domain Skills & Certifications
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {tech.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                  Workload: <strong>{tech.activeWorkload} Active Job(s)</strong>
                </span>
                <span className="text-blue-600 font-semibold">Bay #{tech.id.slice(-2)}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Technician Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-purple-50 text-purple-600 rounded-xl">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Add Technician</h3>
                  <p className="text-xs text-slate-500">Register a new specialist technician</p>
                </div>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anand Kumar"
                  value={newTech.name}
                  onChange={(e) => setNewTech({ ...newTech, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Phone Number *</label>
                <input
                  type="text"
                  required
                  value={newTech.phone}
                  onChange={(e) => setNewTech({ ...newTech, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Skills (Comma Separated) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Engine, Brakes, Transmission, Heavy Vehicle Specialist"
                  value={newTech.skills}
                  onChange={(e) => setNewTech({ ...newTech, skills: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Initial Status</label>
                  <select
                    value={newTech.status}
                    onChange={(e) =>
                      setNewTech({
                        ...newTech,
                        status: e.target.value as 'Available' | 'In Service',
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
                  >
                    <option value="Available">Available</option>
                    <option value="In Service">In Service</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Rating (1-5)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={newTech.rating}
                    onChange={(e) => setNewTech({ ...newTech, rating: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-md"
                >
                  Save Specialist
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
