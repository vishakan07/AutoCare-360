import {
  Customer,
  Vehicle,
  ServiceRequest,
  Technician,
  NotificationItem,
  ServiceHistoryRecord,
  Estimate,
  Inspection,
  VehicleHealthData,
  SLAStatus,
  TechnicianMatchScore,
  ServiceCategory,
  VehicleType,
} from '../types';

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'CUST-001',
    name: 'Rajesh Sharma',
    email: 'rajesh.sharma@example.com',
    phone: '+91 98450 12345',
    address: 'Indiranagar, Bangalore, Karnataka',
    totalVehicles: 2,
    registeredDate: '2025-01-15',
  },
  {
    id: 'CUST-002',
    name: 'Priya Patel',
    email: 'priya.patel@example.com',
    phone: '+91 98765 43210',
    address: 'Andheri West, Mumbai, Maharashtra',
    totalVehicles: 1,
    registeredDate: '2025-02-10',
  },
  {
    id: 'CUST-003',
    name: 'Vikram Malhotra',
    email: 'vikram.m@example.com',
    phone: '+91 99100 55667',
    address: 'Vasant Vihar, New Delhi',
    totalVehicles: 1,
    registeredDate: '2025-03-01',
  },
  {
    id: 'CUST-004',
    name: 'Ananya Iyer',
    email: 'ananya.iyer@example.com',
    phone: '+91 94440 98765',
    address: 'Adyar, Chennai, Tamil Nadu',
    totalVehicles: 1,
    registeredDate: '2025-04-12',
  },
  {
    id: 'CUST-005',
    name: 'Gurpreet Logistics Co.',
    email: 'operations@gurpreetlogistics.in',
    phone: '+91 98140 33221',
    address: 'Transport Nagar, Ludhiana, Punjab',
    totalVehicles: 2,
    registeredDate: '2025-01-20',
  },
  {
    id: 'CUST-006',
    name: 'Aditi Rao',
    email: 'aditi.rao@example.com',
    phone: '+91 97312 44556',
    address: 'Koramangala 4th Block, Bangalore, Karnataka',
    totalVehicles: 1,
    registeredDate: '2025-05-18',
  },
  {
    id: 'CUST-007',
    name: 'Rohan Deshmukh',
    email: 'rohan.deshmukh@example.com',
    phone: '+91 98220 77889',
    address: 'Shivaji Nagar, Pune, Maharashtra',
    totalVehicles: 1,
    registeredDate: '2025-06-05',
  },
  {
    id: 'CUST-008',
    name: 'Meera Nambiar',
    email: 'meera.nambiar@example.com',
    phone: '+91 94470 12890',
    address: 'Panampilly Nagar, Kochi, Kerala',
    totalVehicles: 1,
    registeredDate: '2025-07-22',
  },
  {
    id: 'CUST-009',
    name: 'Kavita Singhania',
    email: 'kavita.s@singhaniaexports.com',
    phone: '+91 98300 66554',
    address: 'Salt Lake Sector V, Kolkata, West Bengal',
    totalVehicles: 1,
    registeredDate: '2025-08-10',
  },
  {
    id: 'CUST-010',
    name: 'Naveen Reddy (Apex Fleet)',
    email: 'fleet@apexfleetsolutions.com',
    phone: '+91 98490 88776',
    address: 'Gachibowli, Hyderabad, Telangana',
    totalVehicles: 2,
    registeredDate: '2025-09-01',
  },
];

export function computeHealthRecommendations(health: Omit<VehicleHealthData, 'recommendations'>): string[] {
  const recommendations: string[] = [];

  if (health.engineOil.status === 'Service Due' || health.engineOil.score < 50) {
    recommendations.push('Engine oil replacement recommended.');
  }

  if (health.brakes.status === 'Attention' || health.brakes.status === 'Critical' || health.brakes.score < 70) {
    recommendations.push('Brake inspection & pad wear check recommended.');
  }

  if (health.battery.score < 60 || health.battery.status === 'Attention' || health.battery.status === 'Critical') {
    recommendations.push('Battery check & terminal voltage test recommended.');
  }

  if (health.tyres.status === 'Attention' || health.tyres.status === 'Critical' || health.tyres.score < 65) {
    recommendations.push('Tyre rotation, alignment & tread depth check recommended.');
  }

  if (health.suspension.status === 'Attention' || health.suspension.status === 'Critical' || health.suspension.score < 70) {
    recommendations.push('Suspension bushings and shock absorber inspection recommended.');
  }

  if (health.engine.status === 'Attention' || health.engine.status === 'Critical' || health.engine.score < 75) {
    recommendations.push('Engine diagnostic scanning and spark plug check recommended.');
  }

  if (recommendations.length === 0) {
    recommendations.push('All major systems are functioning normally. Next standard periodic service in 5,000 km.');
  }

  return recommendations;
}

export function calculateOverallHealth(components: {
  engine: number;
  brakes: number;
  tyres: number;
  battery: number;
  engineOil: number;
  suspension: number;
}): number {
  const score =
    components.engine * 0.25 +
    components.brakes * 0.2 +
    components.engineOil * 0.15 +
    components.battery * 0.15 +
    components.tyres * 0.15 +
    components.suspension * 0.1;
  return Math.round(score);
}

export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'VEH-001',
    vehicleNumber: 'KA-01-MJ-4521',
    brand: 'Hyundai',
    model: 'Creta 1.5 SX',
    vehicleType: 'Light Vehicle',
    year: 2022,
    mileage: 38450,
    customerId: 'CUST-001',
    customerName: 'Rajesh Sharma',
    lastServiceDate: '2025-11-10',
    health: {
      overallScore: 78,
      engine: { status: 'Good', score: 85, notes: 'Smooth idle, normal compression' },
      brakes: { status: 'Attention', score: 62, notes: 'Front pads 35% remaining' },
      tyres: { status: 'Good', score: 80, notes: '5.2mm tread depth remaining' },
      battery: { status: 'Attention', score: 58, notes: '12.1V resting voltage, sluggish cold crank' },
      engineOil: { status: 'Service Due', score: 45, notes: '8,500 km since last change' },
      suspension: { status: 'Good', score: 88, notes: 'No abnormal noise or leak' },
      recommendations: [
        'Engine oil replacement recommended.',
        'Brake inspection & pad wear check recommended.',
        'Battery check & terminal voltage test recommended.',
      ],
    },
  },
  {
    id: 'VEH-002',
    vehicleNumber: 'MH-12-PQ-8890',
    brand: 'Tata',
    model: 'Nexon EV Empowered',
    vehicleType: 'Light Vehicle',
    year: 2023,
    mileage: 22100,
    customerId: 'CUST-002',
    customerName: 'Priya Patel',
    lastServiceDate: '2026-01-20',
    health: {
      overallScore: 92,
      engine: { status: 'Good', score: 95, notes: 'Electric powertrain healthy' },
      brakes: { status: 'Good', score: 90, notes: 'Regenerative braking optimal' },
      tyres: { status: 'Good', score: 88, notes: 'Even wear pattern' },
      battery: { status: 'Good', score: 94, notes: 'HV pack SOH 98%, 12V aux battery good' },
      engineOil: { status: 'Good', score: 95, notes: 'Reduction gear oil clean' },
      suspension: { status: 'Good', score: 90, notes: 'All linkages tight' },
      recommendations: ['All major systems are functioning normally. Next standard periodic service in 5,000 km.'],
    },
  },
  {
    id: 'VEH-003',
    vehicleNumber: 'DL-03-AB-1234',
    brand: 'Toyota',
    model: 'Innova Crysta 2.4 ZX',
    vehicleType: 'Light Vehicle',
    year: 2021,
    mileage: 64200,
    customerId: 'CUST-003',
    customerName: 'Vikram Malhotra',
    lastServiceDate: '2025-08-15',
    health: {
      overallScore: 68,
      engine: { status: 'Attention', score: 70, notes: 'EGR valve slight soot accumulation' },
      brakes: { status: 'Critical', score: 48, notes: 'Brake pads worn close to minimum thickness' },
      tyres: { status: 'Attention', score: 60, notes: 'Inner shoulder wear on front right tyre' },
      battery: { status: 'Good', score: 82, notes: 'Tested good under load' },
      engineOil: { status: 'Service Due', score: 40, notes: 'Due for 10k km change' },
      suspension: { status: 'Attention', score: 65, notes: 'Front stabilizer bar bush worn' },
      recommendations: [
        'Engine oil replacement recommended.',
        'Brake inspection & pad wear check recommended.',
        'Tyre rotation, alignment & tread depth check recommended.',
        'Suspension bushings and shock absorber inspection recommended.',
        'Engine diagnostic scanning and spark plug check recommended.',
      ],
    },
  },
  {
    id: 'VEH-004',
    vehicleNumber: 'TN-07-CD-5678',
    brand: 'Honda',
    model: 'City 1.5 i-VTEC',
    vehicleType: 'Light Vehicle',
    year: 2020,
    mileage: 51200,
    customerId: 'CUST-004',
    customerName: 'Ananya Iyer',
    lastServiceDate: '2025-10-05',
    health: {
      overallScore: 84,
      engine: { status: 'Good', score: 90, notes: 'Engine runs smoothly' },
      brakes: { status: 'Good', score: 85, notes: 'Brake bite is positive' },
      tyres: { status: 'Attention', score: 64, notes: 'Tyres nearing 45,000 km life' },
      battery: { status: 'Good', score: 88, notes: 'Exide battery 1.5 yrs old' },
      engineOil: { status: 'Good', score: 86, notes: 'Synthetic oil level full' },
      suspension: { status: 'Good', score: 82, notes: 'Normal ride comfort' },
      recommendations: ['Tyre rotation, alignment & tread depth check recommended.'],
    },
  },
  {
    id: 'VEH-005',
    vehicleNumber: 'KA-05-TR-4421',
    brand: 'BharatBenz',
    model: '2823R Heavy Hauler',
    vehicleType: 'Heavy Vehicle',
    year: 2021,
    mileage: 145000,
    customerId: 'CUST-005',
    customerName: 'Gurpreet Logistics Co.',
    lastServiceDate: '2025-12-01',
    health: {
      overallScore: 71,
      engine: { status: 'Good', score: 80, notes: 'OM926 turbo diesel healthy' },
      brakes: { status: 'Attention', score: 65, notes: 'Air brake pneumatic pressure stable, lining check' },
      tyres: { status: 'Attention', score: 58, notes: 'Rear duals show re-tread wear' },
      battery: { status: 'Attention', score: 55, notes: 'Dual 24V battery terminal corrosion' },
      engineOil: { status: 'Service Due', score: 42, notes: 'Heavy duty 15W-40 due for drain' },
      suspension: { status: 'Good', score: 78, notes: 'Multi-leaf spring pack intact' },
      recommendations: [
        'Engine oil replacement recommended.',
        'Brake inspection & pad wear check recommended.',
        'Battery check & terminal voltage test recommended.',
        'Tyre rotation, alignment & tread depth check recommended.',
      ],
    },
  },
  {
    id: 'VEH-006',
    vehicleNumber: 'TS-09-EF-9900',
    brand: 'Mahindra',
    model: 'XUV700 AX7 L Diesel',
    vehicleType: 'Light Vehicle',
    year: 2023,
    mileage: 28900,
    customerId: 'CUST-001',
    customerName: 'Rajesh Sharma',
    lastServiceDate: '2025-11-28',
    health: {
      overallScore: 89,
      engine: { status: 'Good', score: 92, notes: 'mHawk 2.2L pristine' },
      brakes: { status: 'Good', score: 86, notes: 'Electronic parking & discs optimal' },
      tyres: { status: 'Good', score: 84, notes: 'Bridgestone tyres in great condition' },
      battery: { status: 'Good', score: 90, notes: 'State of charge 94%' },
      engineOil: { status: 'Good', score: 88, notes: 'Oil level and viscosity nominal' },
      suspension: { status: 'Good', score: 90, notes: 'Frequency Selective Damping working' },
      recommendations: ['All major systems are functioning normally. Next standard periodic service in 5,000 km.'],
    },
  },
  {
    id: 'VEH-007',
    vehicleNumber: 'KA-51-EX-7890',
    brand: 'Kia',
    model: 'Seltos GTX+ Turbo Petrol',
    vehicleType: 'Light Vehicle',
    year: 2023,
    mileage: 19400,
    customerId: 'CUST-006',
    customerName: 'Aditi Rao',
    lastServiceDate: '2026-02-14',
    health: {
      overallScore: 91,
      engine: { status: 'Good', score: 94, notes: 'Smartstream 1.5 T-GDi operating smoothly' },
      brakes: { status: 'Good', score: 90, notes: 'All-wheel disc pads > 70% life' },
      tyres: { status: 'Good', score: 88, notes: 'Good tread depth 6.0mm' },
      battery: { status: 'Good', score: 92, notes: '12.6V resting charge' },
      engineOil: { status: 'Good', score: 90, notes: 'Synthetic oil level full and clear' },
      suspension: { status: 'Good', score: 92, notes: 'Bushings and dampening nominal' },
      recommendations: ['All major systems are functioning normally. Next standard periodic service in 5,000 km.'],
    },
  },
  {
    id: 'VEH-008',
    vehicleNumber: 'MH-14-GT-3321',
    brand: 'Volkswagen',
    model: 'Virtus 1.5 TSI GT DSG',
    vehicleType: 'Light Vehicle',
    year: 2022,
    mileage: 34200,
    customerId: 'CUST-007',
    customerName: 'Rohan Deshmukh',
    lastServiceDate: '2025-09-10',
    health: {
      overallScore: 74,
      engine: { status: 'Good', score: 86, notes: 'EVO TSI turbo boost verified' },
      brakes: { status: 'Attention', score: 58, notes: 'Front pads 3.2mm remaining, slight shudder' },
      tyres: { status: 'Good', score: 82, notes: 'Good condition' },
      battery: { status: 'Good', score: 80, notes: 'Varta battery operational' },
      engineOil: { status: 'Service Due', score: 48, notes: '9,200 km since last VW Castrol change' },
      suspension: { status: 'Good', score: 85, notes: 'McPherson struts stable' },
      recommendations: [
        'Engine oil replacement recommended.',
        'Brake inspection & pad wear check recommended.',
      ],
    },
  },
  {
    id: 'VEH-009',
    vehicleNumber: 'KL-07-EV-9012',
    brand: 'MG',
    model: 'ZS EV Exclusive Plus',
    vehicleType: 'Light Vehicle',
    year: 2023,
    mileage: 15800,
    customerId: 'CUST-008',
    customerName: 'Meera Nambiar',
    lastServiceDate: '2026-03-01',
    health: {
      overallScore: 95,
      engine: { status: 'Good', score: 98, notes: 'Permanent Magnet Synchronous motor 100%' },
      brakes: { status: 'Good', score: 94, notes: 'KERS regenerative braking optimal' },
      tyres: { status: 'Good', score: 90, notes: 'Even EV wear distribution' },
      battery: { status: 'Good', score: 96, notes: '50.3 kWh LFP battery SOH 99.1%' },
      engineOil: { status: 'Good', score: 95, notes: 'Coolant & transmission oil clean' },
      suspension: { status: 'Good', score: 92, notes: 'Chassis linkages optimal' },
      recommendations: ['All major systems are functioning normally. Next standard periodic service in 5,000 km.'],
    },
  },
  {
    id: 'VEH-010',
    vehicleNumber: 'WB-02-AZ-4500',
    brand: 'BMW',
    model: '330i M Sport',
    vehicleType: 'Light Vehicle',
    year: 2021,
    mileage: 41500,
    customerId: 'CUST-009',
    customerName: 'Kavita Singhania',
    lastServiceDate: '2025-07-15',
    health: {
      overallScore: 82,
      engine: { status: 'Good', score: 90, notes: 'B48 2.0L TwinPower Turbo healthy' },
      brakes: { status: 'Good', score: 85, notes: 'M Sport blue calipers and pads 65%' },
      tyres: { status: 'Good', score: 80, notes: 'Runflat tyres pressure calibrated' },
      battery: { status: 'Good', score: 88, notes: 'AGM 90Ah battery healthy' },
      engineOil: { status: 'Good', score: 82, notes: 'BMW Longlife-04 oil good' },
      suspension: { status: 'Attention', score: 62, notes: 'Front control arm hydro-bearing hairline play' },
      recommendations: ['Suspension bushings and shock absorber inspection recommended.'],
    },
  },
  {
    id: 'VEH-011',
    vehicleNumber: 'TS-07-HB-7744',
    brand: 'Tata',
    model: 'Prima 3530.K Heavy Tipper',
    vehicleType: 'Heavy Vehicle',
    year: 2022,
    mileage: 118000,
    customerId: 'CUST-010',
    customerName: 'Naveen Reddy (Apex Fleet)',
    lastServiceDate: '2025-10-30',
    health: {
      overallScore: 69,
      engine: { status: 'Good', score: 80, notes: 'Cummins ISBe 6.7L diesel strong' },
      brakes: { status: 'Attention', score: 55, notes: 'Heavy air brake lining wear, compressor line moisture' },
      tyres: { status: 'Attention', score: 62, notes: 'Rear bogie dual tyres retread inspect' },
      battery: { status: 'Good', score: 75, notes: 'Dual 12V 150Ah in series' },
      engineOil: { status: 'Service Due', score: 45, notes: '15W-40 CI-4 oil interval reached' },
      suspension: { status: 'Good', score: 82, notes: 'Heavy inverted bogie leaf springs intact' },
      recommendations: [
        'Engine oil replacement recommended.',
        'Brake inspection & pad wear check recommended.',
        'Tyre rotation, alignment & tread depth check recommended.',
      ],
    },
  },
  {
    id: 'VEH-012',
    vehicleNumber: 'TS-08-FD-1209',
    brand: 'Mahindra',
    model: 'Scorpio-N Z8 4Xplor Diesel',
    vehicleType: 'Light Vehicle',
    year: 2023,
    mileage: 27600,
    customerId: 'CUST-010',
    customerName: 'Naveen Reddy (Apex Fleet)',
    lastServiceDate: '2026-01-10',
    health: {
      overallScore: 88,
      engine: { status: 'Good', score: 91, notes: 'mHawk 175PS turbo diesel crisp' },
      brakes: { status: 'Good', score: 88, notes: 'Brake pads 75% life remaining' },
      tyres: { status: 'Good', score: 84, notes: 'All-terrain tyre tread 6.5mm' },
      battery: { status: 'Good', score: 90, notes: 'Amaron 12V 75Ah good' },
      engineOil: { status: 'Good', score: 86, notes: 'Maxmile synthetic oil level full' },
      suspension: { status: 'Good', score: 89, notes: 'Penta-link rear suspension optimal' },
      recommendations: ['All major systems are functioning normally. Next standard periodic service in 5,000 km.'],
    },
  },
];

export const INITIAL_TECHNICIANS: Technician[] = [
  {
    id: 'TECH-001',
    name: 'Arun Kumar',
    phone: '+91 98450 11223',
    skills: ['Brakes', 'Oil Change', 'General Service'],
    vehicleTypes: ['Light Vehicle'],
    availability: 'Available',
    status: 'Available',
    currentJobs: 0,
    activeWorkload: 0,
    experienceYears: 7,
    rating: 4.9,
    completedJobsCount: 142,
  },
  {
    id: 'TECH-002',
    name: 'Bala Subramanian',
    phone: '+91 98765 22334',
    skills: ['Engine', 'AC Service', 'General Service', 'Oil Change'],
    vehicleTypes: ['Light Vehicle', 'Heavy Vehicle'],
    availability: 'Available',
    status: 'Available',
    currentJobs: 1,
    activeWorkload: 1,
    experienceYears: 10,
    rating: 4.8,
    completedJobsCount: 230,
  },
  {
    id: 'TECH-003',
    name: 'Karthik Raman',
    phone: '+91 99100 33445',
    skills: ['Electrical', 'Battery', 'General Service', 'AC Service'],
    vehicleTypes: ['Light Vehicle'],
    availability: 'Available',
    status: 'Available',
    currentJobs: 1,
    activeWorkload: 1,
    experienceYears: 5,
    rating: 4.7,
    completedJobsCount: 98,
  },
  {
    id: 'TECH-004',
    name: 'Gurpreet Singh',
    phone: '+91 98140 44556',
    skills: ['Engine', 'Brakes', 'Tyres', 'General Service'],
    vehicleTypes: ['Heavy Vehicle', 'Light Vehicle'],
    availability: 'Available',
    status: 'Available',
    currentJobs: 0,
    activeWorkload: 0,
    experienceYears: 12,
    rating: 4.95,
    completedJobsCount: 310,
  },
  {
    id: 'TECH-005',
    name: 'Manoj Verma',
    phone: '+91 94440 55667',
    skills: ['Tyres', 'Oil Change', 'General Service', 'Other'],
    vehicleTypes: ['Light Vehicle'],
    availability: 'Busy',
    status: 'In Service',
    currentJobs: 2,
    activeWorkload: 2,
    experienceYears: 4,
    rating: 4.6,
    completedJobsCount: 76,
  },
];

export function findBestTechnicianMatch(
  technicians: Technician[],
  serviceCategory: string,
  vehicleType: VehicleType
): Technician | null {
  if (!technicians || technicians.length === 0) return null;
  const scored = technicians
    .filter((t) => t.availability !== 'On Leave')
    .map((t) => calculateTechnicianMatchScore(t, serviceCategory as any, vehicleType));
  scored.sort((a, b) => b.totalScore - a.totalScore);
  return scored[0]?.technician || technicians[0] || null;
}

// Helper to compute match score
export function calculateTechnicianMatchScore(
  technician: Technician,
  serviceCategory: ServiceCategory,
  vehicleType: VehicleType
): TechnicianMatchScore {
  // Skill match (40%)
  const hasDirectSkill = technician.skills.includes(serviceCategory);
  const hasGeneralSkill = technician.skills.includes('General Service');
  let skillMatch = 0;
  if (hasDirectSkill) skillMatch = 100;
  else if (hasGeneralSkill) skillMatch = 70;
  else skillMatch = 30;

  // Vehicle match (25%)
  let vehicleMatch = 0;
  if (technician.vehicleTypes.includes(vehicleType)) {
    vehicleMatch = 100;
  } else {
    vehicleMatch = 0;
  }

  // Availability (20%)
  let availabilityScore = 0;
  if (technician.availability === 'Available') availabilityScore = 100;
  else if (technician.availability === 'Busy') availabilityScore = 40;
  else availabilityScore = 0;

  // Workload (15%)
  let workloadScore = 100;
  if (technician.currentJobs === 0) workloadScore = 100;
  else if (technician.currentJobs === 1) workloadScore = 75;
  else if (technician.currentJobs === 2) workloadScore = 50;
  else workloadScore = 20;

  const totalScore = Math.round(
    skillMatch * 0.4 + vehicleMatch * 0.25 + availabilityScore * 0.2 + workloadScore * 0.15
  );

  return {
    technician,
    totalScore,
    breakdown: {
      skillMatch: Math.round(skillMatch * 0.4),
      vehicleMatch: Math.round(vehicleMatch * 0.25),
      availability: Math.round(availabilityScore * 0.2),
      workload: Math.round(workloadScore * 0.15),
    },
  };
}

export function calculateSLAStatus(createdAtStr: string, completedAtStr?: string): {
  status: SLAStatus;
  daysElapsed: number;
  hoursRemaining: number;
} {
  const created = new Date(createdAtStr).getTime();
  const targetTime = completedAtStr ? new Date(completedAtStr).getTime() : Date.now();
  const elapsedMs = targetTime - created;
  const elapsedDays = elapsedMs / (1000 * 60 * 60 * 24);

  // Goal = 2 days, Deadline = 3 days
  let status: SLAStatus = 'ON TRACK';
  if (elapsedDays > 3) {
    status = 'BREACHED';
  } else if (elapsedDays >= 2) {
    status = 'AT RISK';
  } else {
    status = 'ON TRACK';
  }

  const deadlineMs = created + 3 * 24 * 60 * 60 * 1000;
  const hoursRemaining = Math.max(0, Math.round((deadlineMs - Date.now()) / (1000 * 60 * 60)));

  return {
    status,
    daysElapsed: Number(elapsedDays.toFixed(1)),
    hoursRemaining,
  };
}

// Initial Service Requests covering various stages for seamless testing
export const INITIAL_SERVICE_REQUESTS: ServiceRequest[] = [
  {
    id: 'SR-1001',
    customerId: 'CUST-001',
    customerName: 'Rajesh Sharma',
    customerPhone: '+91 98450 12345',
    vehicleId: 'VEH-001',
    vehicleNumber: 'KA-01-MJ-4521',
    vehicleName: 'Hyundai Creta 1.5 SX',
    vehicleType: 'Light Vehicle',
    serviceCategory: 'Oil Change',
    problemDescription: 'Scheduled 40,000 km oil change and brake pedal spongy sensation.',
    preferredDate: '2026-08-31',
    priority: 'High',
    additionalNotes: 'Please check the brake pads and battery fluid level.',
    status: 'NEW',
    assignedQueue: 'LightVehicleQueue',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago (ON TRACK)
    goalDate: new Date(Date.now() + 44 * 60 * 60 * 1000).toISOString(),
    deadlineDate: new Date(Date.now() + 68 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'SR-1002',
    customerId: 'CUST-003',
    customerName: 'Vikram Malhotra',
    customerPhone: '+91 99100 55667',
    vehicleId: 'VEH-003',
    vehicleNumber: 'DL-03-AB-1234',
    vehicleName: 'Toyota Innova Crysta 2.4 ZX',
    vehicleType: 'Light Vehicle',
    serviceCategory: 'Brakes',
    problemDescription: 'High squealing sound during braking, vibration in steering wheel at speed > 70 km/h.',
    preferredDate: '2026-08-28',
    priority: 'Urgent',
    status: 'WAITING FOR APPROVAL',
    assignedQueue: 'LightVehicleQueue',
    createdAt: new Date(Date.now() - 28 * 60 * 60 * 1000).toISOString(), // 28 hours ago (ON TRACK)
    goalDate: new Date(Date.now() + 20 * 60 * 60 * 1000).toISOString(),
    deadlineDate: new Date(Date.now() + 44 * 60 * 60 * 1000).toISOString(),
    inspectionId: 'INSP-1002',
    estimateId: 'EST-1002',
  },
  {
    id: 'SR-1003',
    customerId: 'CUST-005',
    customerName: 'Gurpreet Logistics Co.',
    customerPhone: '+91 98140 33221',
    vehicleId: 'VEH-005',
    vehicleNumber: 'KA-05-TR-4421',
    vehicleName: 'BharatBenz 2823R Heavy Hauler',
    vehicleType: 'Heavy Vehicle',
    serviceCategory: 'Engine',
    problemDescription: 'Power loss when loaded, black smoke from exhaust during uphill hauling.',
    preferredDate: '2026-08-27',
    priority: 'High',
    status: 'APPROVED',
    assignedQueue: 'HeavyVehicleQueue',
    createdAt: new Date(Date.now() - 52 * 60 * 60 * 1000).toISOString(), // 52 hours ago (> 2 days -> AT RISK)
    goalDate: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    deadlineDate: new Date(Date.now() + 20 * 60 * 60 * 1000).toISOString(),
    inspectionId: 'INSP-1003',
    estimateId: 'EST-1003',
  },
  {
    id: 'SR-1004',
    customerId: 'CUST-002',
    customerName: 'Priya Patel',
    customerPhone: '+91 98765 43210',
    vehicleId: 'VEH-002',
    vehicleNumber: 'MH-12-PQ-8890',
    vehicleName: 'Tata Nexon EV Empowered',
    vehicleType: 'Light Vehicle',
    serviceCategory: 'AC Service',
    problemDescription: 'Cabin AC cooling sluggish in Eco mode, musty air smell.',
    preferredDate: '2026-08-29',
    priority: 'Medium',
    status: 'IN SERVICE',
    assignedQueue: 'LightVehicleQueue',
    createdAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
    goalDate: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
    deadlineDate: new Date(Date.now() + 36 * 60 * 60 * 1000).toISOString(),
    technicianId: 'TECH-002',
    technicianName: 'Bala Subramanian',
    inspectionId: 'INSP-1004',
    estimateId: 'EST-1004',
    executionChecklist: {
      vehicleReceived: true,
      inspectionCompleted: true,
      partsVerified: true,
      serviceCompleted: false,
      qualityCheck: false,
    },
  },
  {
    id: 'SR-1005',
    customerId: 'CUST-004',
    customerName: 'Ananya Iyer',
    customerPhone: '+91 94440 98765',
    vehicleId: 'VEH-004',
    vehicleNumber: 'TN-07-CD-5678',
    vehicleName: 'Honda City 1.5 i-VTEC',
    vehicleType: 'Light Vehicle',
    serviceCategory: 'General Service',
    problemDescription: '50,000 km major service package, wheel alignment, engine oil change.',
    preferredDate: '2026-08-25',
    priority: 'Medium',
    status: 'COMPLETED',
    assignedQueue: 'LightVehicleQueue',
    createdAt: new Date(Date.now() - 90 * 60 * 60 * 1000).toISOString(), // > 3 days -> completed
    goalDate: new Date(Date.now() - 42 * 60 * 60 * 1000).toISOString(),
    deadlineDate: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 40 * 60 * 60 * 1000).toISOString(),
    technicianId: 'TECH-001',
    technicianName: 'Arun Kumar',
    inspectionId: 'INSP-1005',
    estimateId: 'EST-1005',
    executionChecklist: {
      vehicleReceived: true,
      inspectionCompleted: true,
      partsVerified: true,
      serviceCompleted: true,
      qualityCheck: true,
    },
  },
  {
    id: 'SR-1006',
    customerId: 'CUST-006',
    customerName: 'Aditi Rao',
    customerPhone: '+91 97312 44556',
    vehicleId: 'VEH-007',
    vehicleNumber: 'KA-51-EX-7890',
    vehicleName: 'Kia Seltos GTX+ Turbo Petrol',
    vehicleType: 'Light Vehicle',
    serviceCategory: 'General Service',
    problemDescription: 'Scheduled 20,000 km periodic maintenance, synthetic oil check & AC pollen filter.',
    preferredDate: '2026-09-02',
    priority: 'Medium',
    status: 'NEW',
    assignedQueue: 'LightVehicleQueue',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    goalDate: new Date(Date.now() + 42 * 60 * 60 * 1000).toISOString(),
    deadlineDate: new Date(Date.now() + 66 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'SR-1007',
    customerId: 'CUST-007',
    customerName: 'Rohan Deshmukh',
    customerPhone: '+91 98220 77889',
    vehicleId: 'VEH-008',
    vehicleNumber: 'MH-14-GT-3321',
    vehicleName: 'Volkswagen Virtus 1.5 TSI GT DSG',
    vehicleType: 'Light Vehicle',
    serviceCategory: 'Brakes',
    problemDescription: 'Front brake pedal shudder at high speed braking, Castrol Edge oil service.',
    preferredDate: '2026-08-30',
    priority: 'High',
    status: 'WAITING FOR APPROVAL',
    assignedQueue: 'LightVehicleQueue',
    createdAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(),
    goalDate: new Date(Date.now() + 28 * 60 * 60 * 1000).toISOString(),
    deadlineDate: new Date(Date.now() + 52 * 60 * 60 * 1000).toISOString(),
    inspectionId: 'INSP-1007',
    estimateId: 'EST-1007',
  },
  {
    id: 'SR-1008',
    customerId: 'CUST-008',
    customerName: 'Meera Nambiar',
    customerPhone: '+91 94470 12890',
    vehicleId: 'VEH-009',
    vehicleNumber: 'KL-07-EV-9012',
    vehicleName: 'MG ZS EV Exclusive Plus',
    vehicleType: 'Light Vehicle',
    serviceCategory: 'Electrical',
    problemDescription: 'EV High-Voltage pack diagnostics, regenerative braking calibration & firmware update.',
    preferredDate: '2026-08-29',
    priority: 'Medium',
    status: 'IN SERVICE',
    assignedQueue: 'LightVehicleQueue',
    createdAt: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
    goalDate: new Date(Date.now() + 18 * 60 * 60 * 1000).toISOString(),
    deadlineDate: new Date(Date.now() + 42 * 60 * 60 * 1000).toISOString(),
    technicianId: 'TECH-003',
    technicianName: 'Karthik Raman',
    inspectionId: 'INSP-1008',
    estimateId: 'EST-1008',
    executionChecklist: {
      vehicleReceived: true,
      inspectionCompleted: true,
      partsVerified: true,
      serviceCompleted: false,
      qualityCheck: false,
    },
  },
  {
    id: 'SR-1009',
    customerId: 'CUST-009',
    customerName: 'Kavita Singhania',
    customerPhone: '+91 98300 66554',
    vehicleId: 'VEH-010',
    vehicleNumber: 'WB-02-AZ-4500',
    vehicleName: 'BMW 330i M Sport',
    vehicleType: 'Light Vehicle',
    serviceCategory: 'Other',
    problemDescription: 'Front suspension clunking over speed humps, hydro-bushings overhaul.',
    preferredDate: '2026-08-28',
    priority: 'High',
    status: 'APPROVED',
    assignedQueue: 'LightVehicleQueue',
    createdAt: new Date(Date.now() - 44 * 60 * 60 * 1000).toISOString(),
    goalDate: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
    deadlineDate: new Date(Date.now() + 28 * 60 * 60 * 1000).toISOString(),
    inspectionId: 'INSP-1009',
    estimateId: 'EST-1009',
  },
  {
    id: 'SR-1010',
    customerId: 'CUST-010',
    customerName: 'Naveen Reddy (Apex Fleet)',
    customerPhone: '+91 98490 88776',
    vehicleId: 'VEH-011',
    vehicleNumber: 'TS-07-HB-7744',
    vehicleName: 'Tata Prima 3530.K Heavy Tipper',
    vehicleType: 'Heavy Vehicle',
    serviceCategory: 'Brakes',
    problemDescription: 'Heavy pneumatic air brake line pressure dropping slowly, brake shoe relining.',
    preferredDate: '2026-08-31',
    priority: 'Urgent',
    status: 'NEW',
    assignedQueue: 'HeavyVehicleQueue',
    createdAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
    goalDate: new Date(Date.now() + 38 * 60 * 60 * 1000).toISOString(),
    deadlineDate: new Date(Date.now() + 62 * 60 * 60 * 1000).toISOString(),
  },
];

export const INITIAL_INSPECTIONS: Record<string, Inspection> = {
  'INSP-1002': {
    id: 'INSP-1002',
    serviceRequestId: 'SR-1002',
    advisorId: 'ADV-01',
    advisorName: 'Sanjay Deshmukh',
    date: '2026-08-29',
    checklist: {
      Engine: { component: 'Engine', status: 'GOOD', notes: 'Normal idle and oil pressure' },
      Brakes: { component: 'Brakes', status: 'CRITICAL', notes: 'Front brake pads worn below 2mm, discs scored' },
      Tyres: { component: 'Tyres', status: 'ATTENTION', notes: 'Front right tyre camber wear' },
      Battery: { component: 'Battery', status: 'GOOD', notes: '12.6V healthy' },
      Suspension: { component: 'Suspension', status: 'ATTENTION', notes: 'Stabilizer link bush cracked' },
      Lights: { component: 'Lights', status: 'GOOD', notes: 'All exterior lamps working' },
      AC: { component: 'AC', status: 'GOOD', notes: 'Blower and cooling normal' },
      Fluids: { component: 'Fluids', status: 'ATTENTION', notes: 'Brake fluid moisture content > 3%' },
    },
    overallObservations: 'Urgent front brake pad & disc rotor skimming required. Stabilizer link bush replacement recommended.',
  },
  'INSP-1003': {
    id: 'INSP-1003',
    serviceRequestId: 'SR-1003',
    advisorId: 'ADV-01',
    advisorName: 'Sanjay Deshmukh',
    date: '2026-08-28',
    checklist: {
      Engine: { component: 'Engine', status: 'CRITICAL', notes: 'Turbo intercooler pipe leaking, air filter choked' },
      Brakes: { component: 'Brakes', status: 'ATTENTION', notes: 'Air brake valves slightly sluggish' },
      Tyres: { component: 'Tyres', status: 'GOOD', notes: 'Heavy ply tyres normal' },
      Battery: { component: 'Battery', status: 'ATTENTION', notes: 'Terminal sulfation cleaned' },
      Suspension: { component: 'Suspension', status: 'GOOD', notes: 'Leaf springs intact' },
      Lights: { component: 'Lights', status: 'GOOD', notes: 'All marker lamps illuminated' },
      AC: { component: 'AC', status: 'GOOD', notes: 'Cabin HVAC fine' },
      Fluids: { component: 'Fluids', status: 'ATTENTION', notes: 'Engine oil dark, fuel filter clogged' },
    },
    overallObservations: 'Intercooler hose replacement and primary/secondary fuel filters replacement required.',
  },
  'INSP-1004': {
    id: 'INSP-1004',
    serviceRequestId: 'SR-1004',
    advisorId: 'ADV-01',
    advisorName: 'Sanjay Deshmukh',
    date: '2026-08-29',
    checklist: {
      Engine: { component: 'Engine', status: 'GOOD', notes: 'Electric drivetrain diagnostic clear' },
      Brakes: { component: 'Brakes', status: 'GOOD', notes: 'Rotors and calipers clean' },
      Tyres: { component: 'Tyres', status: 'GOOD', notes: 'Tread depth optimal' },
      Battery: { component: 'Battery', status: 'GOOD', notes: 'High voltage and low voltage battery healthy' },
      Suspension: { component: 'Suspension', status: 'GOOD', notes: 'Struts nominal' },
      Lights: { component: 'Lights', status: 'GOOD', notes: 'LED units operational' },
      AC: { component: 'AC', status: 'ATTENTION', notes: 'Cabin pollen filter clogged, evaporator coil needs disinfectant' },
      Fluids: { component: 'Fluids', status: 'GOOD', notes: 'Coolant and washer fluid topped up' },
    },
    overallObservations: 'HVAC cabin air filter replacement and antimicrobial duct sanitation recommended.',
  },
  'INSP-1005': {
    id: 'INSP-1005',
    serviceRequestId: 'SR-1005',
    advisorId: 'ADV-01',
    advisorName: 'Sanjay Deshmukh',
    date: '2026-08-26',
    checklist: {
      Engine: { component: 'Engine', status: 'GOOD', notes: 'Completed 50k inspection' },
      Brakes: { component: 'Brakes', status: 'GOOD', notes: 'Cleaned and adjusted' },
      Tyres: { component: 'Tyres', status: 'GOOD', notes: 'Rotated and balanced' },
      Battery: { component: 'Battery', status: 'GOOD', notes: 'Battery health 88%' },
      Suspension: { component: 'Suspension', status: 'GOOD', notes: 'Inspected ok' },
      Lights: { component: 'Lights', status: 'GOOD', notes: 'OK' },
      AC: { component: 'AC', status: 'GOOD', notes: 'OK' },
      Fluids: { component: 'Fluids', status: 'GOOD', notes: 'All fluids changed' },
    },
    overallObservations: '50k periodic maintenance completed successfully.',
  },
  'INSP-1007': {
    id: 'INSP-1007',
    serviceRequestId: 'SR-1007',
    advisorId: 'ADV-01',
    advisorName: 'Sanjay Deshmukh',
    date: '2026-08-30',
    checklist: {
      Engine: { component: 'Engine', status: 'GOOD', notes: 'TSI compression healthy' },
      Brakes: { component: 'Brakes', status: 'CRITICAL', notes: 'Front brake rotors runout 0.08mm causing high-speed vibration' },
      Tyres: { component: 'Tyres', status: 'GOOD', notes: 'Tyre tread depth 5.5mm' },
      Battery: { component: 'Battery', status: 'GOOD', notes: '12.5V nominal' },
      Suspension: { component: 'Suspension', status: 'GOOD', notes: 'Struts intact' },
      Lights: { component: 'Lights', status: 'GOOD', notes: 'LED units functional' },
      AC: { component: 'AC', status: 'GOOD', notes: 'AC compressor normal' },
      Fluids: { component: 'Fluids', status: 'ATTENTION', notes: 'Castrol 5W-40 oil degradation' },
    },
    overallObservations: 'Front brake pads replacement, disc rotor skimming, and 5W-40 full synthetic oil change required.',
  },
  'INSP-1008': {
    id: 'INSP-1008',
    serviceRequestId: 'SR-1008',
    advisorId: 'ADV-01',
    advisorName: 'Sanjay Deshmukh',
    date: '2026-08-29',
    checklist: {
      Engine: { component: 'Engine', status: 'GOOD', notes: 'EV Drive motor diagnostic clean' },
      Brakes: { component: 'Brakes', status: 'GOOD', notes: 'Regenerative braking parameters calibrated' },
      Tyres: { component: 'Tyres', status: 'GOOD', notes: 'Tyre pressure monitoring checked' },
      Battery: { component: 'Battery', status: 'GOOD', notes: 'HV pack cell balancing within 5mV' },
      Suspension: { component: 'Suspension', status: 'GOOD', notes: 'Chassis bushings tight' },
      Lights: { component: 'Lights', status: 'GOOD', notes: 'Projector headlamps focused' },
      AC: { component: 'AC', status: 'GOOD', notes: 'Battery thermal management chiller loop fine' },
      Fluids: { component: 'Fluids', status: 'GOOD', notes: 'Dielectric battery coolant nominal' },
    },
    overallObservations: 'BMS software firmware flash update and high voltage isolation test in progress.',
  },
  'INSP-1009': {
    id: 'INSP-1009',
    serviceRequestId: 'SR-1009',
    advisorId: 'ADV-01',
    advisorName: 'Sanjay Deshmukh',
    date: '2026-08-28',
    checklist: {
      Engine: { component: 'Engine', status: 'GOOD', notes: 'TwinPower Turbo healthy' },
      Brakes: { component: 'Brakes', status: 'GOOD', notes: 'M Sport calipers inspected' },
      Tyres: { component: 'Tyres', status: 'ATTENTION', notes: 'Front tyres uneven outer edge wear from bushing play' },
      Battery: { component: 'Battery', status: 'GOOD', notes: 'AGM battery healthy' },
      Suspension: { component: 'Suspension', status: 'CRITICAL', notes: 'Front lower wishbone hydraulic bushings torn' },
      Lights: { component: 'Lights', status: 'GOOD', notes: 'Laserlight units operating' },
      AC: { component: 'AC', status: 'GOOD', notes: 'Climate control cooling normal' },
      Fluids: { component: 'Fluids', status: 'GOOD', notes: 'BMW Longlife fluid verified' },
    },
    overallObservations: 'Front lower control arm hydro-bearing wishbone replacement and 3D laser wheel alignment approved.',
  },
};

export const INITIAL_ESTIMATES: Record<string, Estimate> = {
  'EST-1002': {
    id: 'EST-1002',
    serviceRequestId: 'SR-1002',
    parts: [
      { id: 'P-1', name: 'Front Ceramic Brake Pads Set (OEM)', cost: 3400 },
      { id: 'P-2', name: 'Brake Disc Rotor Surface Skimming (Pair)', cost: 1200 },
      { id: 'P-3', name: 'DOT 4 High Performance Brake Fluid (1L)', cost: 650 },
      { id: 'P-4', name: 'Front Stabilizer Link Bushing Kit', cost: 850 },
    ],
    labor: [
      { id: 'L-1', name: 'Brake System Overhaul & Disc Service', cost: 1400 },
      { id: 'L-2', name: 'Suspension Linkage Replacement Labor', cost: 600 },
      { id: 'L-3', name: 'Four Wheel Alignment & Calibration', cost: 750 },
    ],
    partsTotal: 6100,
    laborTotal: 2750,
    grandTotal: 8850,
    status: 'SENT',
    advisorNotes: 'Safety critical brake replacement. Includes 6-month / 10,000 km warranty on parts.',
    createdAt: '2026-08-29T11:00:00.000Z',
    updatedAt: '2026-08-29T11:00:00.000Z',
  },
  'EST-1003': {
    id: 'EST-1003',
    serviceRequestId: 'SR-1003',
    parts: [
      { id: 'P-1', name: 'Heavy Duty Turbo Intercooler Silicone Hose', cost: 4200 },
      { id: 'P-2', name: 'Primary & Secondary Diesel Fuel Filter Cartridge', cost: 2800 },
      { id: 'P-3', name: 'High Airflow Engine Intake Filter', cost: 1950 },
    ],
    labor: [
      { id: 'L-1', name: 'Turbo Intercooler System Overhaul & Pressure Test', cost: 2200 },
      { id: 'L-2', name: 'Fuel System Bleeding & ECU Sensor Calibration', cost: 1100 },
    ],
    partsTotal: 8950,
    laborTotal: 3300,
    grandTotal: 12250,
    status: 'APPROVED',
    advisorNotes: 'Approved by fleet manager Gurpreet Singh.',
    customerNotes: 'Approved. Please expedite so truck can resume transit on 31st.',
    createdAt: '2026-08-28T14:30:00.000Z',
    updatedAt: '2026-08-28T16:00:00.000Z',
  },
  'EST-1004': {
    id: 'EST-1004',
    serviceRequestId: 'SR-1004',
    parts: [
      { id: 'P-1', name: 'Activated Carbon PM2.5 Cabin Air Filter', cost: 1150 },
      { id: 'P-2', name: 'HVAC Antimicrobial Evaporator Foam Cleanser', cost: 750 },
    ],
    labor: [
      { id: 'L-1', name: 'AC Duct Deep Cleaning & Sanitization', cost: 950 },
      { id: 'L-2', name: 'HVAC Temperature Differential Test & Diagnostics', cost: 450 },
    ],
    partsTotal: 1900,
    laborTotal: 1400,
    grandTotal: 3300,
    status: 'APPROVED',
    createdAt: '2026-08-29T09:15:00.000Z',
    updatedAt: '2026-08-29T10:00:00.000Z',
  },
  'EST-1005': {
    id: 'EST-1005',
    serviceRequestId: 'SR-1005',
    parts: [
      { id: 'P-1', name: 'Fully Synthetic 0W-20 Engine Oil (4L)', cost: 2800 },
      { id: 'P-2', name: 'OEM Engine Oil Filter & Washer', cost: 550 },
      { id: 'P-3', name: 'Air Filter & Spark Plugs (Set of 4)', cost: 1800 },
    ],
    labor: [
      { id: 'L-1', name: '50,000 km Comprehensive Service Package', cost: 2200 },
      { id: 'L-2', name: 'Wheel Balancing & Tyre Rotation', cost: 800 },
    ],
    partsTotal: 5150,
    laborTotal: 3000,
    grandTotal: 8150,
    status: 'APPROVED',
    createdAt: '2026-08-26T10:00:00.000Z',
    updatedAt: '2026-08-26T11:30:00.000Z',
  },
  'EST-1007': {
    id: 'EST-1007',
    serviceRequestId: 'SR-1007',
    parts: [
      { id: 'P-1', name: 'VW Front Brembo Brake Pad Set (GT Edition)', cost: 4200 },
      { id: 'P-2', name: 'Front Ventilated Disc Rotor True Skimming', cost: 1400 },
      { id: 'P-3', name: 'Castrol Edge 5W-40 Fully Synthetic Oil (4.5L)', cost: 3200 },
      { id: 'P-4', name: 'OEM Oil Filter & Crush Gasket', cost: 600 },
    ],
    labor: [
      { id: 'L-1', name: 'Front Brake System Overhaul & Disc Precision Bedding', cost: 1200 },
      { id: 'L-2', name: 'DSG Transmission ECU Diagnostic Health Scan', cost: 800 },
    ],
    partsTotal: 9400,
    laborTotal: 2000,
    grandTotal: 11400,
    status: 'SENT',
    advisorNotes: 'Includes high-temp brake bedding and full OBD2 transmission scan.',
    createdAt: '2026-08-30T04:30:00.000Z',
    updatedAt: '2026-08-30T04:30:00.000Z',
  },
  'EST-1008': {
    id: 'EST-1008',
    serviceRequestId: 'SR-1008',
    parts: [
      { id: 'P-1', name: 'MG ZS EV Cabin Dust & Allergen HEPA Filter', cost: 1600 },
      { id: 'P-2', name: 'EV High Voltage Dielectric Battery Coolant Top-Up', cost: 1200 },
    ],
    labor: [
      { id: 'L-1', name: 'High-Voltage Battery BMS Health Certification & Cell Balancing', cost: 1400 },
    ],
    partsTotal: 2800,
    laborTotal: 1400,
    grandTotal: 4200,
    status: 'APPROVED',
    advisorNotes: 'Approved by Meera Nambiar for EV Battery health certification.',
    createdAt: '2026-08-29T12:00:00.000Z',
    updatedAt: '2026-08-29T13:30:00.000Z',
  },
  'EST-1009': {
    id: 'EST-1009',
    serviceRequestId: 'SR-1009',
    parts: [
      { id: 'P-1', name: 'BMW OEM Front Control Arm Hydro-Bearing Wishbones (Pair)', cost: 11800 },
      { id: 'P-2', name: 'Front Stabilizer Link End Assemblies', cost: 2400 },
    ],
    labor: [
      { id: 'L-1', name: 'Suspension Wishbone Replacement & Torque Setting', cost: 2600 },
      { id: 'L-2', name: '3D Laser Multi-Link Suspension Wheel Alignment', cost: 1500 },
    ],
    partsTotal: 14200,
    laborTotal: 4100,
    grandTotal: 18300,
    status: 'APPROVED',
    customerNotes: 'Approved. Ensure 3D wheel alignment is precisely calibrated for highway cruising.',
    advisorNotes: 'BMW genuine components with 1-year unlimited mileage replacement warranty.',
    createdAt: '2026-08-28T16:00:00.000Z',
    updatedAt: '2026-08-28T17:45:00.000Z',
  },
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'NOTIF-001',
    customerId: 'CUST-004',
    title: 'Vehicle Service Completed',
    message: 'Your vehicle service SR-1005 for Honda City (TN-07-CD-5678) has been completed successfully.',
    serviceRequestId: 'SR-1005',
    date: '2026-08-28T17:30:00.000Z',
    read: false,
    type: 'SERVICE_COMPLETED',
    emailPreview: {
      to: 'ananya.iyer@example.com',
      subject: 'Vehicle Service Completed - AutoCare 360 [SR-1005]',
      body: `Dear Ananya Iyer,\n\nYour vehicle service SR-1005 for Honda City 1.5 i-VTEC (TN-07-CD-5678) has been successfully completed.\n\nTechnician: Arun Kumar\nTotal Amount: ₹8,150\nQuality Inspection: Passed 100%\n\nYour vehicle is ready for pickup or complimentary doorstep drop.\n\nThank you for choosing AutoCare 360!`,
    },
  },
  {
    id: 'NOTIF-002',
    customerId: 'CUST-003',
    title: 'Service Estimate Ready for Approval',
    message: 'Estimate for SR-1002 (Toyota Innova Crysta) is ready for your review and approval (Total: ₹8,850).',
    serviceRequestId: 'SR-1002',
    date: '2026-08-29T11:05:00.000Z',
    read: false,
    type: 'ESTIMATE_READY',
  },
  {
    id: 'NOTIF-003',
    customerId: 'CUST-001',
    title: 'Service Request Received',
    message: 'Your service request SR-1001 for Hyundai Creta (KA-01-MJ-4521) has been created and queued for inspection.',
    serviceRequestId: 'SR-1001',
    date: '2026-08-30T01:45:00.000Z',
    read: true,
    type: 'STATUS_UPDATE',
  },
  {
    id: 'NOTIF-004',
    customerId: 'CUST-007',
    title: 'Estimate Ready for Approval',
    message: 'Estimate for SR-1007 (Volkswagen Virtus 1.5 GT) is awaiting your review (Total: ₹11,400).',
    serviceRequestId: 'SR-1007',
    date: '2026-08-30T04:35:00.000Z',
    read: false,
    type: 'ESTIMATE_READY',
  },
  {
    id: 'NOTIF-005',
    customerId: 'CUST-008',
    title: 'EV Service in Progress',
    message: 'Work on your MG ZS EV (KL-07-EV-9012) is underway with technician Karthik Raman.',
    serviceRequestId: 'SR-1008',
    date: '2026-08-29T14:00:00.000Z',
    read: false,
    type: 'STATUS_UPDATE',
  },
];

export const INITIAL_SERVICE_HISTORY: ServiceHistoryRecord[] = [
  {
    id: 'HIST-001',
    date: '2026-08-28',
    serviceRequestId: 'SR-1005',
    vehicleId: 'VEH-004',
    vehicleNumber: 'TN-07-CD-5678',
    vehicleName: 'Honda City 1.5 i-VTEC',
    serviceType: '50,000 km Major Periodic Service',
    technicianName: 'Arun Kumar',
    partsCost: 5150,
    laborCost: 3000,
    totalCost: 8150,
    status: 'COMPLETED',
    notes: 'Engine oil, filter replacement, spark plugs check, full wheel alignment and multi-point inspection.',
  },
  {
    id: 'HIST-002',
    date: '2025-11-10',
    serviceRequestId: 'SR-0940',
    vehicleId: 'VEH-001',
    vehicleNumber: 'KA-01-MJ-4521',
    vehicleName: 'Hyundai Creta 1.5 SX',
    serviceType: '30,000 km Routine Maintenance',
    technicianName: 'Bala Subramanian',
    partsCost: 3800,
    laborCost: 1800,
    totalCost: 5600,
    status: 'COMPLETED',
    notes: 'Engine oil changed, AC filter replaced, brake cleaning.',
  },
  {
    id: 'HIST-003',
    date: '2026-01-20',
    serviceRequestId: 'SR-0985',
    vehicleId: 'VEH-002',
    vehicleNumber: 'MH-12-PQ-8890',
    vehicleName: 'Tata Nexon EV Empowered',
    serviceType: 'EV Annual Health Check & Firmware',
    technicianName: 'Karthik Raman',
    partsCost: 850,
    laborCost: 1500,
    totalCost: 2350,
    status: 'COMPLETED',
    notes: 'BMS software update, brake fluid flush, high voltage insulation test.',
  },
  {
    id: 'HIST-004',
    date: '2025-12-01',
    serviceRequestId: 'SR-0962',
    vehicleId: 'VEH-005',
    vehicleNumber: 'KA-05-TR-4421',
    vehicleName: 'BharatBenz 2823R Heavy Hauler',
    serviceType: 'Heavy Hauler Full Transmission & Fluid Service',
    technicianName: 'Gurpreet Singh',
    partsCost: 14500,
    laborCost: 4500,
    totalCost: 19000,
    status: 'COMPLETED',
    notes: 'Gearbox synthetic fluid change, differential oil replacement, propeller shaft greasing.',
  },
  {
    id: 'HIST-005',
    date: '2026-01-10',
    serviceRequestId: 'SR-0978',
    vehicleId: 'VEH-012',
    vehicleNumber: 'TS-08-FD-1209',
    vehicleName: 'Mahindra Scorpio-N Z8 4Xplor',
    serviceType: '20,000 km Routine Service & 4x4 Drivetrain Check',
    technicianName: 'Manoj Verma',
    partsCost: 4200,
    laborCost: 2200,
    totalCost: 6400,
    status: 'COMPLETED',
    notes: 'Engine oil, oil filter, air filter, transfer case fluid level verification.',
  },
];
