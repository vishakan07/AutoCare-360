import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  UserRole,
  Customer,
  Vehicle,
  ServiceRequest,
  ServiceStatus,
  Technician,
  NotificationItem,
  ServiceHistoryRecord,
  Inspection,
  Estimate,
  EstimateLineItem,
  InspectionItem,
  ServiceExecutionChecklist,
  VehicleType,
  ServiceCategory,
  ServicePriority,
} from '../types';
import {
  INITIAL_CUSTOMERS,
  INITIAL_VEHICLES,
  INITIAL_TECHNICIANS,
  INITIAL_SERVICE_REQUESTS,
  INITIAL_INSPECTIONS,
  INITIAL_ESTIMATES,
  INITIAL_NOTIFICATIONS,
  INITIAL_SERVICE_HISTORY,
  computeHealthRecommendations,
  calculateOverallHealth,
  calculateTechnicianMatchScore,
} from '../data/initialData';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
}

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  activeCustomerId: string;
  setActiveCustomerId: (id: string) => void;
  activeTechnicianId: string;
  setActiveTechnicianId: (id: string) => void;
  
  // Data State
  customers: Customer[];
  vehicles: Vehicle[];
  serviceRequests: ServiceRequest[];
  inspections: Record<string, Inspection>;
  estimates: Record<string, Estimate>;
  technicians: Technician[];
  notifications: NotificationItem[];
  serviceHistory: ServiceHistoryRecord[];
  
  // Toasts
  toasts: ToastMessage[];
  showToast: (type: 'success' | 'error' | 'warning' | 'info', title: string, message: string) => void;
  removeToast: (id: string) => void;

  // Actions
  addVehicle: (data: {
    vehicleNumber: string;
    brand: string;
    model: string;
    vehicleType: VehicleType;
    year: number;
    mileage: number;
    customerId?: string;
  }) => Vehicle;
  
  createServiceRequest: (data: {
    vehicleId: string;
    serviceCategory: ServiceCategory;
    problemDescription: string;
    preferredDate: string;
    priority: ServicePriority;
    additionalNotes?: string;
  }) => ServiceRequest;

  updateServiceStatus: (serviceRequestId: string, status: ServiceStatus) => void;

  saveInspection: (
    serviceRequestId: string,
    checklist: Record<string, InspectionItem>,
    observations: string
  ) => void;

  saveEstimate: (
    serviceRequestId: string,
    parts: { name: string; cost: number; quantity?: number }[],
    labor: { name: string; cost: number }[],
    advisorNotes?: string
  ) => void;

  approveEstimate: (serviceRequestId: string, customerNotes?: string) => void;
  rejectEstimate: (serviceRequestId: string, reason: string) => void;
  requestEstimateRevision: (serviceRequestId: string, feedback: string) => void;

  assignTechnician: (serviceRequestId: string, technicianId: string) => void;
  autoAssignBestTechnician: (serviceRequestId: string) => Technician | null;
  addTechnician: (data: {
    name: string;
    phone: string;
    skills: string[];
    status: 'Available' | 'In Service';
    rating: number;
  }) => void;
  updateTechnicianStatus: (technicianId: string, status: 'Available' | 'In Service') => void;

  startService: (serviceRequestId: string) => void;
  updateExecutionChecklist: (serviceRequestId: string, checklist: Partial<ServiceExecutionChecklist>) => void;
  completeService: (serviceRequestId: string, techNotes?: string) => void;

  markNotificationAsRead: (notificationId: string) => void;
  markAllNotificationsAsRead: (customerId: string) => void;

  resetDemoData: () => void;
}

const STORAGE_KEYS = {
  ROLE: 'autocare_role',
  ACTIVE_CUST: 'autocare_active_cust',
  ACTIVE_TECH: 'autocare_active_tech',
  CUSTOMERS: 'autocare_customers',
  VEHICLES: 'autocare_vehicles',
  REQUESTS: 'autocare_service_requests',
  INSPECTIONS: 'autocare_inspections',
  ESTIMATES: 'autocare_estimates',
  TECHNICIANS: 'autocare_technicians',
  NOTIFICATIONS: 'autocare_notifications',
  HISTORY: 'autocare_history',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error loading ${key} from localStorage`, error);
    return defaultValue;
  }
}

function loadAndMergeArray<T extends { id: string }>(key: string, initialItems: T[]): T[] {
  try {
    const item = localStorage.getItem(key);
    if (!item) return initialItems;
    const stored = JSON.parse(item);
    if (!Array.isArray(stored)) return initialItems;

    const existingIds = new Set(stored.map((i: any) => i.id));
    const newItems = initialItems.filter((i) => !existingIds.has(i.id));
    return [...stored, ...newItems];
  } catch (error) {
    console.error(`Error merging ${key} from localStorage`, error);
    return initialItems;
  }
}

function loadAndMergeRecord<T>(key: string, initialRecords: Record<string, T>): Record<string, T> {
  try {
    const item = localStorage.getItem(key);
    if (!item) return initialRecords;
    const stored = JSON.parse(item);
    if (typeof stored !== 'object' || stored === null) return initialRecords;
    return { ...initialRecords, ...stored };
  } catch (error) {
    console.error(`Error merging ${key} record from localStorage`, error);
    return initialRecords;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage`, error);
  }
}

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>(() => loadFromStorage(STORAGE_KEYS.ROLE, 'CUSTOMER'));
  const [activeCustomerId, setActiveCustomerIdState] = useState<string>(() =>
    loadFromStorage(STORAGE_KEYS.ACTIVE_CUST, 'CUST-001')
  );
  const [activeTechnicianId, setActiveTechnicianIdState] = useState<string>(() =>
    loadFromStorage(STORAGE_KEYS.ACTIVE_TECH, 'TECH-001')
  );

  const [customers, setCustomers] = useState<Customer[]>(() =>
    loadAndMergeArray(STORAGE_KEYS.CUSTOMERS, INITIAL_CUSTOMERS)
  );
  const [vehicles, setVehicles] = useState<Vehicle[]>(() =>
    loadAndMergeArray(STORAGE_KEYS.VEHICLES, INITIAL_VEHICLES)
  );
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>(() =>
    loadAndMergeArray(STORAGE_KEYS.REQUESTS, INITIAL_SERVICE_REQUESTS)
  );
  const [inspections, setInspections] = useState<Record<string, Inspection>>(() =>
    loadAndMergeRecord(STORAGE_KEYS.INSPECTIONS, INITIAL_INSPECTIONS)
  );
  const [estimates, setEstimates] = useState<Record<string, Estimate>>(() =>
    loadAndMergeRecord(STORAGE_KEYS.ESTIMATES, INITIAL_ESTIMATES)
  );
  const [technicians, setTechnicians] = useState<Technician[]>(() =>
    loadAndMergeArray(STORAGE_KEYS.TECHNICIANS, INITIAL_TECHNICIANS)
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    loadAndMergeArray(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS)
  );
  const [serviceHistory, setServiceHistory] = useState<ServiceHistoryRecord[]>(() =>
    loadAndMergeArray(STORAGE_KEYS.HISTORY, INITIAL_SERVICE_HISTORY)
  );

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to localStorage
  useEffect(() => saveToStorage(STORAGE_KEYS.ROLE, role), [role]);
  useEffect(() => saveToStorage(STORAGE_KEYS.ACTIVE_CUST, activeCustomerId), [activeCustomerId]);
  useEffect(() => saveToStorage(STORAGE_KEYS.ACTIVE_TECH, activeTechnicianId), [activeTechnicianId]);
  useEffect(() => saveToStorage(STORAGE_KEYS.CUSTOMERS, customers), [customers]);
  useEffect(() => saveToStorage(STORAGE_KEYS.VEHICLES, vehicles), [vehicles]);
  useEffect(() => saveToStorage(STORAGE_KEYS.REQUESTS, serviceRequests), [serviceRequests]);
  useEffect(() => saveToStorage(STORAGE_KEYS.INSPECTIONS, inspections), [inspections]);
  useEffect(() => saveToStorage(STORAGE_KEYS.ESTIMATES, estimates), [estimates]);
  useEffect(() => saveToStorage(STORAGE_KEYS.TECHNICIANS, technicians), [technicians]);
  useEffect(() => saveToStorage(STORAGE_KEYS.NOTIFICATIONS, notifications), [notifications]);
  useEffect(() => saveToStorage(STORAGE_KEYS.HISTORY, serviceHistory), [serviceHistory]);

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    showToast('info', 'Role Switched', `Active view is now ${newRole.replace('_', ' ')}`);
  };

  const setActiveCustomerId = (id: string) => {
    setActiveCustomerIdState(id);
  };

  const setActiveTechnicianId = (id: string) => {
    setActiveTechnicianIdState(id);
  };

  const showToast = (type: 'success' | 'error' | 'warning' | 'info', title: string, message: string) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // 1. Maintain Vehicle Data / Add Vehicle
  const addVehicle = (data: {
    vehicleNumber: string;
    brand: string;
    model: string;
    vehicleType: VehicleType;
    year: number;
    mileage: number;
    customerId?: string;
  }): Vehicle => {
    const targetCustId = data.customerId || activeCustomerId;
    const targetCust = customers.find((c) => c.id === targetCustId) || customers[0];

    const baseHealthScore = Math.max(65, Math.min(95, 100 - Math.floor(data.mileage / 4000)));

    const rawHealth = {
      engine: { status: 'Good' as const, score: baseHealthScore, notes: 'Initial diagnostic nominal' },
      brakes: { status: 'Good' as const, score: baseHealthScore - 5, notes: 'Lining thickness standard' },
      tyres: { status: 'Good' as const, score: baseHealthScore, notes: 'Tread depth ok' },
      battery: { status: 'Good' as const, score: 88, notes: 'Healthy charge voltage' },
      engineOil: {
        status: (data.mileage > 40000 ? 'Service Due' : 'Good') as any,
        score: data.mileage > 40000 ? 45 : 85,
        notes: data.mileage > 40000 ? 'Periodic oil replacement recommended' : 'Clean viscosity',
      },
      suspension: { status: 'Good' as const, score: baseHealthScore, notes: 'Dampers intact' },
    };

    const overallScore = calculateOverallHealth({
      engine: rawHealth.engine.score,
      brakes: rawHealth.brakes.score,
      tyres: rawHealth.tyres.score,
      battery: rawHealth.battery.score,
      engineOil: rawHealth.engineOil.score,
      suspension: rawHealth.suspension.score,
    });

    const recommendations = computeHealthRecommendations({ overallScore, ...rawHealth });

    const newVehicle: Vehicle = {
      id: `VEH-${String(vehicles.length + 1).padStart(3, '0')}`,
      vehicleNumber: data.vehicleNumber.toUpperCase().trim(),
      brand: data.brand.trim(),
      model: data.model.trim(),
      vehicleType: data.vehicleType,
      year: Number(data.year),
      mileage: Number(data.mileage),
      customerId: targetCust.id,
      customerName: targetCust.name,
      lastServiceDate: new Date().toISOString().split('T')[0],
      health: {
        overallScore,
        ...rawHealth,
        recommendations,
      },
    };

    setVehicles((prev) => [newVehicle, ...prev]);

    // Update customer vehicle count
    setCustomers((prev) =>
      prev.map((c) => (c.id === targetCust.id ? { ...c, totalVehicles: c.totalVehicles + 1 } : c))
    );

    showToast('success', 'Vehicle Registered', `${newVehicle.brand} ${newVehicle.model} (${newVehicle.vehicleNumber}) added successfully.`);
    return newVehicle;
  };

  // 2. Submit Service Request & Vehicle Routing
  const createServiceRequest = (data: {
    vehicleId: string;
    serviceCategory: ServiceCategory;
    problemDescription: string;
    preferredDate: string;
    priority: ServicePriority;
    additionalNotes?: string;
  }): ServiceRequest => {
    const vehicle = vehicles.find((v) => v.id === data.vehicleId);
    if (!vehicle) {
      throw new Error('Vehicle not found');
    }

    const customer = customers.find((c) => c.id === vehicle.customerId) || customers[0];

    // Generate Service ID: SR-1001 onwards
    const nextNum = 1001 + serviceRequests.length;
    const serviceId = `SR-${nextNum}`;

    // Requirement 10: Route Requests Based on Vehicle Type
    const assignedQueue: 'LightVehicleQueue' | 'HeavyVehicleQueue' =
      vehicle.vehicleType === 'Light Vehicle' ? 'LightVehicleQueue' : 'HeavyVehicleQueue';

    const now = new Date();
    const goalDate = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString();
    const deadlineDate = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString();

    const newRequest: ServiceRequest = {
      id: serviceId,
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      vehicleId: vehicle.id,
      vehicleNumber: vehicle.vehicleNumber,
      vehicleName: `${vehicle.brand} ${vehicle.model}`,
      vehicleType: vehicle.vehicleType,
      serviceCategory: data.serviceCategory,
      problemDescription: data.problemDescription,
      preferredDate: data.preferredDate,
      priority: data.priority,
      additionalNotes: data.additionalNotes,
      status: 'NEW',
      assignedQueue,
      createdAt: now.toISOString(),
      goalDate,
      deadlineDate,
    };

    setServiceRequests((prev) => [newRequest, ...prev]);

    // Create Notification
    const notif: NotificationItem = {
      id: `NOTIF-${Date.now().toString().slice(-4)}`,
      customerId: customer.id,
      title: 'Service Request Created',
      message: `Your request ${serviceId} for ${vehicle.brand} ${vehicle.model} (${vehicle.vehicleNumber}) has been submitted and assigned to ${assignedQueue}.`,
      serviceRequestId: serviceId,
      date: now.toISOString(),
      read: false,
      type: 'STATUS_UPDATE',
    };
    setNotifications((prev) => [notif, ...prev]);

    showToast('success', 'Request Submitted', `Service request ${serviceId} created successfully.`);
    return newRequest;
  };

  // 3. Digital Vehicle Inspection
  const saveInspection = (
    serviceRequestId: string,
    checklist: Record<string, InspectionItem>,
    observations: string
  ) => {
    const request = serviceRequests.find((r) => r.id === serviceRequestId);
    if (!request) return;

    const inspId = `INSP-${serviceRequestId.replace('SR-', '')}`;
    const newInspection: Inspection = {
      id: inspId,
      serviceRequestId,
      advisorId: 'ADV-01',
      advisorName: 'Sanjay Deshmukh',
      date: new Date().toISOString().split('T')[0],
      checklist,
      overallObservations: observations,
    };

    setInspections((prev) => ({ ...prev, [inspId]: newInspection }));

    // Update vehicle health based on inspection
    const getCompStatus = (comp: string): 'Good' | 'Attention' | 'Critical' | 'Service Due' => {
      const item = checklist[comp];
      if (!item) return 'Good';
      if (item.status === 'CRITICAL') return 'Critical';
      if (item.status === 'ATTENTION') return 'Attention';
      return 'Good';
    };

    const getScoreFromStatus = (st: 'Good' | 'Attention' | 'Critical' | 'Service Due') => {
      if (st === 'Critical') return 40;
      if (st === 'Attention') return 65;
      if (st === 'Service Due') return 50;
      return 90;
    };

    const updatedComponents = {
      engine: { status: getCompStatus('Engine'), score: getScoreFromStatus(getCompStatus('Engine')), notes: checklist['Engine']?.notes || '' },
      brakes: { status: getCompStatus('Brakes'), score: getScoreFromStatus(getCompStatus('Brakes')), notes: checklist['Brakes']?.notes || '' },
      tyres: { status: getCompStatus('Tyres'), score: getScoreFromStatus(getCompStatus('Tyres')), notes: checklist['Tyres']?.notes || '' },
      battery: { status: getCompStatus('Battery'), score: getScoreFromStatus(getCompStatus('Battery')), notes: checklist['Battery']?.notes || '' },
      engineOil: { status: getCompStatus('Fluids'), score: getScoreFromStatus(getCompStatus('Fluids')), notes: checklist['Fluids']?.notes || '' },
      suspension: { status: getCompStatus('Suspension'), score: getScoreFromStatus(getCompStatus('Suspension')), notes: checklist['Suspension']?.notes || '' },
    };

    const overallScore = calculateOverallHealth({
      engine: updatedComponents.engine.score,
      brakes: updatedComponents.brakes.score,
      tyres: updatedComponents.tyres.score,
      battery: updatedComponents.battery.score,
      engineOil: updatedComponents.engineOil.score,
      suspension: updatedComponents.suspension.score,
    });

    const recommendations = computeHealthRecommendations({ overallScore, ...updatedComponents });

    setVehicles((prev) =>
      prev.map((v) =>
        v.id === request.vehicleId
          ? {
              ...v,
              health: {
                overallScore,
                ...updatedComponents,
                recommendations,
              },
            }
          : v
      )
    );

    // Update service request status to ESTIMATE
    setServiceRequests((prev) =>
      prev.map((r) =>
        r.id === serviceRequestId
          ? { ...r, status: 'ESTIMATE', inspectionId: inspId }
          : r
      )
    );

    showToast('success', 'Inspection Saved', `Inspection recorded. Status advanced to ESTIMATE.`);
  };

  // 4. Generate & Send Estimate
  const saveEstimate = (
    serviceRequestId: string,
    parts: { name: string; cost: number }[],
    labor: { name: string; cost: number }[],
    advisorNotes?: string
  ) => {
    const request = serviceRequests.find((r) => r.id === serviceRequestId);
    if (!request) return;

    const estId = `EST-${serviceRequestId.replace('SR-', '')}`;
    const partsLineItems: EstimateLineItem[] = parts.map((p, idx) => ({
      id: `P-${idx + 1}`,
      name: p.name,
      cost: Number(p.cost),
    }));

    const laborLineItems: EstimateLineItem[] = labor.map((l, idx) => ({
      id: `L-${idx + 1}`,
      name: l.name,
      cost: Number(l.cost),
    }));

    const partsTotal = partsLineItems.reduce((sum, item) => sum + item.cost, 0);
    const laborTotal = laborLineItems.reduce((sum, item) => sum + item.cost, 0);
    const grandTotal = partsTotal + laborTotal;

    const newEstimate: Estimate = {
      id: estId,
      serviceRequestId,
      parts: partsLineItems,
      labor: laborLineItems,
      partsTotal,
      laborTotal,
      grandTotal,
      status: 'SENT',
      advisorNotes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setEstimates((prev) => ({ ...prev, [estId]: newEstimate }));

    setServiceRequests((prev) =>
      prev.map((r) =>
        r.id === serviceRequestId
          ? { ...r, status: 'WAITING FOR APPROVAL', estimateId: estId }
          : r
      )
    );

    // Notify customer
    const notif: NotificationItem = {
      id: `NOTIF-${Date.now().toString().slice(-4)}`,
      customerId: request.customerId,
      title: 'Service Estimate Ready for Review',
      message: `Estimate for ${request.id} (${request.vehicleName}) is ready. Total: ₹${grandTotal.toLocaleString('en-IN')}. Please approve to proceed.`,
      serviceRequestId,
      date: new Date().toISOString(),
      read: false,
      type: 'ESTIMATE_READY',
    };
    setNotifications((prev) => [notif, ...prev]);

    showToast('success', 'Estimate Sent', `Estimate sent to customer. Status is WAITING FOR APPROVAL.`);
  };

  // 5. Customer Approval Actions
  const approveEstimate = (serviceRequestId: string, customerNotes?: string) => {
    const request = serviceRequests.find((r) => r.id === serviceRequestId);
    if (!request) return;

    if (request.estimateId && estimates[request.estimateId]) {
      setEstimates((prev) => ({
        ...prev,
        [request.estimateId!]: {
          ...prev[request.estimateId!],
          status: 'APPROVED',
          customerNotes,
          updatedAt: new Date().toISOString(),
        },
      }));
    }

    setServiceRequests((prev) =>
      prev.map((r) => (r.id === serviceRequestId ? { ...r, status: 'APPROVED' } : r))
    );

    showToast('success', 'Estimate Approved', `Estimate for ${serviceRequestId} approved. Ready for technician assignment.`);
  };

  const rejectEstimate = (serviceRequestId: string, reason: string) => {
    const request = serviceRequests.find((r) => r.id === serviceRequestId);
    if (!request) return;

    if (request.estimateId && estimates[request.estimateId]) {
      setEstimates((prev) => ({
        ...prev,
        [request.estimateId!]: {
          ...prev[request.estimateId!],
          status: 'REJECTED',
          customerNotes: reason,
          updatedAt: new Date().toISOString(),
        },
      }));
    }

    setServiceRequests((prev) =>
      prev.map((r) =>
        r.id === serviceRequestId ? { ...r, status: 'REJECTED', rejectionReason: reason } : r
      )
    );

    showToast('warning', 'Estimate Rejected', `Service request ${serviceRequestId} marked as REJECTED.`);
  };

  const requestEstimateRevision = (serviceRequestId: string, feedback: string) => {
    const request = serviceRequests.find((r) => r.id === serviceRequestId);
    if (!request) return;

    if (request.estimateId && estimates[request.estimateId]) {
      setEstimates((prev) => ({
        ...prev,
        [request.estimateId!]: {
          ...prev[request.estimateId!],
          status: 'REVISION_REQUESTED',
          customerNotes: feedback,
          updatedAt: new Date().toISOString(),
        },
      }));
    }

    setServiceRequests((prev) =>
      prev.map((r) =>
        r.id === serviceRequestId ? { ...r, status: 'ESTIMATE REVISION' } : r
      )
    );

    showToast('info', 'Revision Requested', `Revision feedback sent to service advisor.`);
  };

  // 6. Technician Assignment
  const assignTechnician = (serviceRequestId: string, technicianId: string) => {
    const tech = technicians.find((t) => t.id === technicianId);
    if (!tech) return;

    setTechnicians((prev) =>
      prev.map((t) =>
        t.id === technicianId ? { ...t, currentJobs: t.currentJobs + 1 } : t
      )
    );

    setServiceRequests((prev) =>
      prev.map((r) =>
        r.id === serviceRequestId
          ? {
              ...r,
              technicianId: tech.id,
              technicianName: tech.name,
              status: 'ASSIGNED',
              executionChecklist: {
                vehicleReceived: false,
                inspectionCompleted: false,
                partsVerified: false,
                serviceCompleted: false,
                qualityCheck: false,
              },
            }
          : r
      )
    );

    showToast('success', 'Technician Assigned', `${tech.name} assigned to ${serviceRequestId}. Status: ASSIGNED.`);
  };

  // 7. Auto Assign Best Technician
  const autoAssignBestTechnician = (serviceRequestId: string): Technician | null => {
    const request = serviceRequests.find((r) => r.id === serviceRequestId);
    if (!request) return null;

    // Calculate match scores for all technicians
    const scoredTechs = technicians
      .filter((t) => t.availability !== 'On Leave')
      .map((t) => calculateTechnicianMatchScore(t, request.serviceCategory, request.vehicleType));

    // Sort descending by total score
    scoredTechs.sort((a, b) => b.totalScore - a.totalScore);

    if (scoredTechs.length === 0) {
      showToast('error', 'No Technician Available', 'No available technician found for this job.');
      return null;
    }

    const bestMatch = scoredTechs[0];
    assignTechnician(serviceRequestId, bestMatch.technician.id);
    return bestMatch.technician;
  };

  const updateServiceStatus = (serviceRequestId: string, status: ServiceStatus) => {
    setServiceRequests((prev) =>
      prev.map((r) => (r.id === serviceRequestId ? { ...r, status } : r))
    );
    showToast('info', 'Status Updated', `Request ${serviceRequestId} updated to ${status}.`);
  };

  const addTechnician = (data: {
    name: string;
    phone: string;
    skills: string[];
    status: 'Available' | 'In Service';
    rating: number;
  }) => {
    const newTech: Technician = {
      id: `TECH-${String(technicians.length + 1).padStart(3, '0')}`,
      name: data.name,
      phone: data.phone,
      skills: data.skills,
      vehicleTypes: ['Light Vehicle', 'Heavy Vehicle'],
      availability: data.status === 'Available' ? 'Available' : 'Busy',
      status: data.status,
      currentJobs: 0,
      activeWorkload: 0,
      experienceYears: 5,
      rating: data.rating,
      completedJobsCount: 0,
    };
    setTechnicians((prev) => [newTech, ...prev]);
    showToast('success', 'Technician Added', `${data.name} added to technician roster.`);
  };

  const updateTechnicianStatus = (technicianId: string, status: 'Available' | 'In Service') => {
    setTechnicians((prev) =>
      prev.map((t) =>
        t.id === technicianId
          ? {
              ...t,
              status,
              availability: status === 'Available' ? 'Available' : 'Busy',
            }
          : t
      )
    );
  };

  // 8. Service Execution & Completion
  const startService = (serviceRequestId: string) => {
    setServiceRequests((prev) =>
      prev.map((r) =>
        r.id === serviceRequestId
          ? {
              ...r,
              status: 'IN SERVICE',
              executionChecklist: r.executionChecklist || {
                vehicleReceived: true,
                inspectionCompleted: false,
                partsVerified: false,
                serviceCompleted: false,
                qualityCheck: false,
              },
            }
          : r
      )
    );

    showToast('info', 'Service Started', `Work initiated on ${serviceRequestId}. Status: IN SERVICE.`);
  };

  const updateExecutionChecklist = (
    serviceRequestId: string,
    checklistUpdate: Partial<ServiceExecutionChecklist>
  ) => {
    setServiceRequests((prev) =>
      prev.map((r) => {
        if (r.id !== serviceRequestId) return r;
        const current = r.executionChecklist || {
          vehicleReceived: false,
          inspectionCompleted: false,
          partsVerified: false,
          serviceCompleted: false,
          qualityCheck: false,
        };
        const updated = { ...current, ...checklistUpdate };
        
        let newStatus = r.status;
        if (updated.qualityCheck && updated.serviceCompleted) {
          newStatus = 'QUALITY CHECK';
        } else if (r.status === 'ASSIGNED' && (updated.vehicleReceived || updated.inspectionCompleted)) {
          newStatus = 'IN SERVICE';
        }

        return {
          ...r,
          status: newStatus,
          executionChecklist: updated,
        };
      })
    );
  };

  const completeService = (serviceRequestId: string, techNotes?: string) => {
    const request = serviceRequests.find((r) => r.id === serviceRequestId);
    if (!request) return;

    const estimate = request.estimateId ? estimates[request.estimateId] : null;
    const partsCost = estimate ? estimate.partsTotal : 2500;
    const laborCost = estimate ? estimate.laborTotal : 1500;
    const totalCost = estimate ? estimate.grandTotal : 4000;

    const nowIso = new Date().toISOString();
    const todayDate = nowIso.split('T')[0];

    // Update Request
    setServiceRequests((prev) =>
      prev.map((r) =>
        r.id === serviceRequestId
          ? {
              ...r,
              status: 'COMPLETED',
              completedAt: nowIso,
              executionChecklist: {
                vehicleReceived: true,
                inspectionCompleted: true,
                partsVerified: true,
                serviceCompleted: true,
                qualityCheck: true,
              },
            }
          : r
      )
    );

    // Update Technician stats
    if (request.technicianId) {
      setTechnicians((prev) =>
        prev.map((t) =>
          t.id === request.technicianId
            ? {
                ...t,
                status: 'Available',
                availability: 'Available',
                currentJobs: Math.max(0, t.currentJobs - 1),
                activeWorkload: Math.max(0, (t.activeWorkload || 1) - 1),
                completedJobsCount: t.completedJobsCount + 1,
              }
            : t
        )
      );
    }

    // Add to Service History
    const newHistoryRecord: ServiceHistoryRecord = {
      id: `HIST-${Date.now().toString().slice(-4)}`,
      date: todayDate,
      serviceRequestId,
      vehicleId: request.vehicleId,
      vehicleNumber: request.vehicleNumber,
      vehicleName: request.vehicleName,
      serviceType: `${request.serviceCategory} & Periodic Check`,
      technicianName: request.technicianName || 'AutoCare 360 Certified Tech',
      partsCost,
      laborCost,
      totalCost,
      status: 'COMPLETED',
      notes: techNotes || `Service executed per manufacturer standard. All 5 execution stages verified and quality passed.`,
    };

    setServiceHistory((prev) => [newHistoryRecord, ...prev]);

    // Update Vehicle Health to Good & update lastServiceDate
    setVehicles((prev) =>
      prev.map((v) => {
        if (v.id !== request.vehicleId) return v;
        const newScore = 95;
        const refreshedHealth = {
          overallScore: newScore,
          engine: { status: 'Good' as const, score: 95, notes: 'Post-service diagnostic optimal' },
          brakes: { status: 'Good' as const, score: 92, notes: 'Inspected and calibrated' },
          tyres: { status: 'Good' as const, score: 90, notes: 'Pressure & balancing set' },
          battery: { status: 'Good' as const, score: 94, notes: 'Alternator & terminal test clear' },
          engineOil: { status: 'Good' as const, score: 98, notes: 'Fresh synthetic oil filled' },
          suspension: { status: 'Good' as const, score: 92, notes: 'Torque specs verified' },
          recommendations: ['All major systems are functioning normally. Next standard periodic service in 5,000 km.'],
        };
        return {
          ...v,
          lastServiceDate: todayDate,
          health: refreshedHealth,
        };
      })
    );

    // Create Notification & Simulated Email
    const customer = customers.find((c) => c.id === request.customerId);
    const emailTo = customer ? customer.email : 'customer@example.com';
    const custName = customer ? customer.name : request.customerName;

    const notif: NotificationItem = {
      id: `NOTIF-${Date.now().toString().slice(-4)}`,
      customerId: request.customerId,
      title: 'Vehicle Service Completed',
      message: `Your vehicle service ${serviceRequestId} for ${request.vehicleName} (${request.vehicleNumber}) has been completed successfully.`,
      serviceRequestId,
      date: nowIso,
      read: false,
      type: 'SERVICE_COMPLETED',
      emailPreview: {
        to: emailTo,
        subject: `Vehicle Service Completed - AutoCare 360 [${serviceRequestId}]`,
        body: `Dear ${custName},\n\nYour vehicle service ${serviceRequestId} for ${request.vehicleName} (${request.vehicleNumber}) has been successfully completed.\n\nTechnician: ${request.technicianName || 'AutoCare Team'}\nTotal Invoiced: ₹${totalCost.toLocaleString('en-IN')}\nStatus: Ready for Delivery\n\nThank you for choosing AutoCare 360 Intelligent Fleet & Service Management!`,
      },
    };

    setNotifications((prev) => [notif, ...prev]);

    showToast('success', 'Service Completed', `Service ${serviceRequestId} completed! Customer notified and history updated.`);
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = (custId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.customerId === custId ? { ...n, read: true } : n))
    );
  };

  const resetDemoData = () => {
    localStorage.clear();
    setRoleState('CUSTOMER');
    setActiveCustomerIdState('CUST-001');
    setActiveTechnicianIdState('TECH-001');
    setCustomers(INITIAL_CUSTOMERS);
    setVehicles(INITIAL_VEHICLES);
    setServiceRequests(INITIAL_SERVICE_REQUESTS);
    setInspections(INITIAL_INSPECTIONS);
    setEstimates(INITIAL_ESTIMATES);
    setTechnicians(INITIAL_TECHNICIANS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setServiceHistory(INITIAL_SERVICE_HISTORY);
    showToast('info', 'Demo Reset', 'All localStorage collections have been restored to default state.');
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        activeCustomerId,
        setActiveCustomerId,
        activeTechnicianId,
        setActiveTechnicianId,
        customers,
        vehicles,
        serviceRequests,
        inspections,
        estimates,
        technicians,
        notifications,
        serviceHistory,
        toasts,
        showToast,
        removeToast,
        addVehicle,
        createServiceRequest,
        saveInspection,
        saveEstimate,
        approveEstimate,
        rejectEstimate,
        requestEstimateRevision,
        assignTechnician,
        autoAssignBestTechnician,
        addTechnician,
        updateTechnicianStatus,
        updateServiceStatus,
        startService,
        updateExecutionChecklist,
        completeService,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
