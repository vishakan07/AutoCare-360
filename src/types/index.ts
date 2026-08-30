export type UserRole = 'CUSTOMER' | 'SERVICE_ADVISOR' | 'TECHNICIAN' | 'ADMIN';

export type VehicleType = 'Light Vehicle' | 'Heavy Vehicle';

export type HealthStatus = 'Good' | 'Attention' | 'Critical' | 'Service Due';

export type ServicePriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export type ServiceStatus =
  | 'NEW'
  | 'INSPECTION'
  | 'ESTIMATE'
  | 'WAITING FOR APPROVAL'
  | 'ESTIMATE REVISION'
  | 'APPROVED'
  | 'REJECTED'
  | 'ASSIGNED'
  | 'IN SERVICE'
  | 'QUALITY CHECK'
  | 'COMPLETED';

export type SLAStatus = 'ON TRACK' | 'AT RISK' | 'BREACHED';

export type ServiceCategory =
  | 'General Service'
  | 'Engine'
  | 'Brakes'
  | 'Tyres'
  | 'Battery'
  | 'Oil Change'
  | 'AC Service'
  | 'Electrical'
  | 'Other';

export interface ComponentHealth {
  status: HealthStatus;
  score: number; // 0 - 100
  lastChecked?: string;
  notes?: string;
}

export interface VehicleHealthData {
  overallScore: number;
  engine: ComponentHealth;
  brakes: ComponentHealth;
  tyres: ComponentHealth;
  battery: ComponentHealth;
  engineOil: ComponentHealth;
  suspension: ComponentHealth;
  recommendations: string[];
}

export interface Vehicle {
  id: string;
  vehicleNumber: string;
  brand: string;
  model: string;
  vehicleType: VehicleType;
  year: number;
  mileage: number; // in km
  customerId: string;
  customerName: string;
  lastServiceDate: string;
  health: VehicleHealthData;
  imageUrl?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  totalVehicles: number;
  registeredDate: string;
}

export interface InspectionItem {
  component: 'Engine' | 'Brakes' | 'Tyres' | 'Battery' | 'Suspension' | 'Lights' | 'AC' | 'Fluids' | string;
  status: 'GOOD' | 'ATTENTION' | 'CRITICAL';
  score?: number;
  notes: string;
}

export type EstimateItem = EstimateLineItem;

export interface Inspection {
  id: string;
  serviceRequestId: string;
  advisorId: string;
  advisorName: string;
  date: string;
  checklist: Record<string, InspectionItem>;
  overallObservations: string;
}

export interface EstimateLineItem {
  id: string;
  name: string;
  cost: number;
  quantity?: number;
}

export interface Estimate {
  id: string;
  serviceRequestId: string;
  parts: EstimateLineItem[];
  labor: EstimateLineItem[];
  partsTotal: number;
  laborTotal: number;
  grandTotal: number;
  status: 'DRAFT' | 'SENT' | 'APPROVED' | 'REJECTED' | 'REVISION_REQUESTED';
  advisorNotes?: string;
  notes?: string;
  customerNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Technician {
  id: string;
  name: string;
  phone?: string;
  skills: string[];
  vehicleTypes: VehicleType[];
  availability: 'Available' | 'Busy' | 'On Leave';
  status?: 'Available' | 'In Service' | 'Busy';
  currentJobs: number;
  activeWorkload?: number;
  experienceYears: number;
  rating: number;
  completedJobsCount: number;
}

export interface TechnicianMatchScore {
  technician: Technician;
  totalScore: number; // 0 - 100%
  breakdown: {
    skillMatch: number; // weight 40%
    vehicleMatch: number; // weight 25%
    availability: number; // weight 20%
    workload: number; // weight 15%
  };
}

export interface ServiceExecutionChecklist {
  vehicleReceived: boolean;
  inspectionCompleted: boolean;
  partsVerified: boolean;
  serviceCompleted: boolean;
  qualityCheck: boolean;
}

export interface ServiceRequest {
  id: string; // e.g. SR-1001
  customerId: string;
  customerName: string;
  customerPhone: string;
  vehicleId: string;
  vehicleNumber: string;
  vehicleName: string;
  vehicleType: VehicleType;
  serviceCategory: ServiceCategory;
  problemDescription: string;
  preferredDate: string;
  priority: ServicePriority;
  additionalNotes?: string;
  status: ServiceStatus;
  assignedQueue: 'LightVehicleQueue' | 'HeavyVehicleQueue';
  createdAt: string;
  goalDate: string; // created + 2 days
  deadlineDate: string; // created + 3 days
  completedAt?: string;
  technicianId?: string;
  technicianName?: string;
  inspectionId?: string;
  estimateId?: string;
  executionChecklist?: ServiceExecutionChecklist;
  rejectionReason?: string;
}

export interface NotificationItem {
  id: string;
  customerId: string;
  title: string;
  message: string;
  serviceRequestId: string;
  date: string;
  read: boolean;
  type: 'STATUS_UPDATE' | 'ESTIMATE_READY' | 'SERVICE_COMPLETED' | 'REMINDER';
  emailPreview?: {
    to: string;
    subject: string;
    body: string;
  };
}

export interface ServiceHistoryRecord {
  id: string;
  date: string;
  serviceRequestId: string;
  vehicleId: string;
  vehicleNumber: string;
  vehicleName: string;
  serviceType: string;
  technicianName: string;
  partsCost: number;
  laborCost: number;
  totalCost: number;
  status: string;
  notes?: string;
}
