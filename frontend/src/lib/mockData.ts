import {
  User,
  Resource,
  Qualification,
  Booking,
  Incident,
  AuditEntry,
  NotificationItem,
} from '@/types';

export const DEMO_USERS: Record<string, User> = {
  MEMBER: {
    id: 'user-tejas',
    name: 'Tejas Kute',
    email: 'tejas@benchshare.io',
    password: 'Password@123',
    role: 'ADMIN',
    department: 'Robotics & Makerspace',
    weeklyUsedHours: 5,
    maxWeeklyHours: 8,
    strikes: 0,
    avatarInitials: 'T',
  },
  OWNER: {
    id: 'user-kulkarni',
    name: 'Prof. Kulkarni',
    email: 'owner@benchshare.io',
    password: 'Password@123',
    role: 'OWNER',
    department: 'Atharva Makerspace',
    weeklyUsedHours: 2,
    maxWeeklyHours: 20,
    strikes: 0,
    avatarInitials: 'PK',
  },
  VERIFIER: {
    id: 'user-verifier',
    name: 'Dr. Nair',
    email: 'verifier@benchshare.io',
    password: 'Password@123',
    role: 'VERIFIER',
    department: 'Safety & Compliance',
    weeklyUsedHours: 0,
    maxWeeklyHours: 20,
    strikes: 0,
    avatarInitials: 'DN',
  },
};

export const INITIAL_RESOURCES: Resource[] = [
  {
    id: 'res-cnc-1',
    name: 'Haas CNC Router – Lab 2',
    orgName: 'Atharva Makerspace',
    city: 'Mumbai',
    category: 'CNC',
    location: 'Lab 2',
    rateLabel: '₹90/hr',
    nextSlot: '3:00 PM – 4:00 PM',
    imageUrl:
      'https://images.unsplash.com/photo-1565439390118-323c37f9d4c4?auto=format&fit=crop&w=900&q=80',
    description:
      'High precision CNC router for academic and research projects.',
    ownerName: 'Prof. Kulkarni',
    requiredQualifications: ['CNC Safety L2', 'Lab Access'],
    policy: {
      maxHoursPerWeek: 8,
      maxDurationHours: 4,
      advanceBookingDays: 14,
      approvalRequired: true,
      bufferMinutes: 15,
    },
    checklist: [
      'Emergency stop works',
      'Tool bits secured',
      'Work area clean',
    ],
  },
  {
    id: 'res-sem-2',
    name: 'Zeiss SEM',
    orgName: 'Research Lab',
    city: 'Mumbai',
    category: 'Microscope',
    location: 'Research Lab',
    rateLabel: '₹500/hr',
    nextSlot: '5:00 PM – 6:00 PM',
    imageUrl:
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=80',
    description:
      'Scanning Electron Microscope for nanoscale surface characterization.',
    ownerName: 'Prof. Kulkarni',
    requiredQualifications: ['CNC Safety L2', 'Laser Safety', 'Lab Access'],
    policy: {
      maxHoursPerWeek: 6,
      maxDurationHours: 3,
      advanceBookingDays: 14,
      approvalRequired: true,
      bufferMinutes: 30,
    },
    checklist: [
      'Vacuum chamber sealed',
      'Stage calibrated',
      'Sample holder clean',
    ],
  },
  {
    id: 'res-prusa-3',
    name: '3D Printer (Prusa)',
    orgName: 'Innovation Lab',
    city: 'Mumbai',
    category: '3D Printer',
    location: 'Innovation Lab',
    rateLabel: '₹200/hr',
    nextSlot: '4:00 PM – 6:00 PM',
    imageUrl:
      'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=80',
    description:
      'Multi-material FDM 3D printer for rapid functional prototyping.',
    ownerName: 'Prof. Kulkarni',
    requiredQualifications: ['Lab Access'],
    policy: {
      maxHoursPerWeek: 12,
      maxDurationHours: 6,
      advanceBookingDays: 7,
      approvalRequired: false,
      bufferMinutes: 15,
    },
    checklist: [
      'Build plate clean',
      'Filament loaded',
      'Nozzle clear',
    ],
  },
];

export const INITIAL_QUALIFICATIONS: Qualification[] = [
  {
    id: 'qual-1',
    userId: 'user-tejas',
    userName: 'Tejas Kute',
    title: 'CNC Safety L2',
    issuer: 'TechSafe Academy',
    status: 'VERIFIED',
    submittedAt: '14 Mar 2025',
    expiresAt: '14 Mar 2027',
    evidenceUrl:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
    checks: {
      nameMatches: true,
      notExpired: true,
      issuerRecognized: true,
    },
  },
  {
    id: 'qual-2',
    userId: 'user-tejas',
    userName: 'Tejas Kute',
    title: 'Laser Safety',
    issuer: 'Laser Inst.',
    status: 'PENDING',
    submittedAt: '29 Nov 2025',
    evidenceUrl:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
    checks: {
      nameMatches: true,
      notExpired: true,
      issuerRecognized: true,
    },
  },
  {
    id: 'qual-3',
    userId: 'user-tejas',
    userName: 'Tejas Kute',
    title: 'Lab Access Card',
    issuer: 'Atharva Makerspace',
    status: 'REJECTED',
    submittedAt: '20 Nov 2025',
    rejectionReason: 'Invalid document',
    evidenceUrl:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
    checks: {
      nameMatches: false,
      notExpired: true,
      issuerRecognized: true,
    },
  },
  {
    id: 'qual-4',
    userId: 'user-riya',
    userName: 'Riya Sharma',
    title: 'CNC Safety L2',
    issuer: 'TechSafe Academy',
    status: 'PENDING',
    submittedAt: '2 min ago',
    expiresAt: '14/03/2027',
    evidenceUrl:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
    checks: {
      nameMatches: true,
      notExpired: true,
      issuerRecognized: true,
    },
  },
  {
    id: 'qual-5',
    userId: 'user-arjun',
    userName: 'Arjun Mehta',
    title: 'Laser Safety',
    issuer: 'Laser Inst.',
    status: 'PENDING',
    submittedAt: '5 min ago',
    expiresAt: '20/05/2027',
    evidenceUrl:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
    checks: {
      nameMatches: true,
      notExpired: true,
      issuerRecognized: true,
    },
  },
  {
    id: 'qual-6',
    userId: 'user-sneha',
    userName: 'Sneha Verma',
    title: 'Lab Access',
    issuer: 'Atharva Makerspace',
    status: 'PENDING',
    submittedAt: '10 min ago',
    expiresAt: '01/01/2028',
    evidenceUrl:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
    checks: {
      nameMatches: true,
      notExpired: true,
      issuerRecognized: true,
    },
  },
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bk-101',
    resourceId: 'res-cnc-1',
    resourceName: 'Haas CNC Router – Lab 2',
    resourceLocation: 'Lab 2',
    resourceImageUrl:
      'https://images.unsplash.com/photo-1565439390118-323c37f9d4c4?auto=format&fit=crop&w=600&q=80',
    userId: 'user-tejas',
    userName: 'Tejas Kute',
    ownerName: 'Prof. Kulkarni',
    purpose: 'Research Project',
    dateLabel: 'Mon, Dec 1',
    timeRange: '3:00 PM – 5:00 PM',
    hours: 2,
    fairShareScore: 94,
    status: 'CHECKED_OUT',
    timeline: [
      { label: 'Booked', timestamp: 'Mon, 10:24 AM', done: true },
      { label: 'Approved', timestamp: 'Mon, 10:30 AM', done: true },
      { label: 'Pre-use Handoff', timestamp: 'Mon, 10:45 AM', done: true },
      { label: 'Returned', timestamp: 'Mon, 4:12 PM', done: false },
      { label: 'Completed', timestamp: 'Mon, 4:20 PM', done: false },
    ],
    preUsePhotos: [
      'https://images.unsplash.com/photo-1565439390118-323c37f9d4c4?auto=format&fit=crop&w=600&q=80',
    ],
    postUsePhotos: [
      'https://images.unsplash.com/photo-1565439390118-323c37f9d4c4?auto=format&fit=crop&w=600&q=80',
    ],
    aiSummary: {
      overall: 'minor_wear',
      message: 'Possible minor wear near spindle',
      confidence: 72,
    },
  },
  {
    id: 'bk-102',
    resourceId: 'res-sem-2',
    resourceName: 'Zeiss SEM – Research Lab',
    resourceLocation: 'Research Lab',
    resourceImageUrl:
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=600&q=80',
    userId: 'user-tejas',
    userName: 'Tejas Kute',
    ownerName: 'Prof. Kulkarni',
    purpose: 'Nanoscale Coating Analysis',
    dateLabel: 'Tomorrow',
    timeRange: '11:00 AM – 1:00 PM',
    hours: 2,
    fairShareScore: 88,
    status: 'PENDING',
    timeline: [
      { label: 'Booked', timestamp: 'Today, 9:15 AM', done: true },
      { label: 'Approved', timestamp: 'Pending', done: false },
    ],
  },
  {
    id: 'bk-103',
    resourceId: 'res-cnc-1',
    resourceName: 'CNC Router',
    resourceLocation: 'Lab 2',
    resourceImageUrl:
      'https://images.unsplash.com/photo-1565439390118-323c37f9d4c4?auto=format&fit=crop&w=600&q=80',
    userId: 'user-riya',
    userName: 'Riya Sharma',
    ownerName: 'Prof. Kulkarni',
    purpose: 'Capstone Chassis Milling',
    dateLabel: 'Wed, Dec 3',
    timeRange: '2:00 PM – 4:00 PM',
    hours: 2,
    fairShareScore: 92,
    status: 'PENDING',
    timeline: [{ label: 'Booked', timestamp: '10m ago', done: true }],
  },
  {
    id: 'bk-104',
    resourceId: 'res-sem-2',
    resourceName: 'SEM',
    resourceLocation: 'Research Lab',
    resourceImageUrl:
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=600&q=80',
    userId: 'user-arjun',
    userName: 'Arjun Mehta',
    ownerName: 'Prof. Kulkarni',
    purpose: 'Surface Grain Inspection',
    dateLabel: 'Thu, Dec 4',
    timeRange: '10:00 AM – 12:00 PM',
    hours: 2,
    fairShareScore: 78,
    status: 'PENDING',
    timeline: [{ label: 'Booked', timestamp: '25m ago', done: true }],
  },
];

export const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 'inc-1',
    bookingId: 'bk-101',
    resourceName: 'CNC Router',
    reportedBy: 'Riya Sharma',
    title: 'Minor Scratch Reported',
    severity: 'LOW',
    status: 'OPEN',
    reportedAt: '1h ago',
  },
];

export const INITIAL_AUDIT_LOGS: AuditEntry[] = [
  {
    seq: 1284,
    time: '2:14 PM',
    action: 'BOOKING',
    entity: 'booking',
    hash: 'a3f9c12e88b0',
    prevHash: '7e2b910d44a1',
  },
  {
    seq: 1283,
    time: '1:50 PM',
    action: 'HANDOFF',
    entity: 'handoff',
    hash: '7e2b910d44a1',
    prevHash: '5d4e882a19c7',
  },
  {
    seq: 1282,
    time: '1:32 PM',
    action: 'UPDATE',
    entity: 'resource',
    hash: '5d4e882a19c7',
    prevHash: '1c0a33f90b21',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'not-1',
    title: 'Your qualification approved',
    timeAgo: '2m ago',
    type: 'success',
    read: false,
  },
  {
    id: 'not-2',
    title: 'Booking confirmed',
    timeAgo: '5m ago',
    type: 'success',
    read: false,
  },
  {
    id: 'not-3',
    title: 'Pre-use handoff due in 1h',
    timeAgo: '10m ago',
    type: 'warning',
    read: false,
  },
];
