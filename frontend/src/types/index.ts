export type OrgRole = 'MEMBER' | 'OWNER' | 'VERIFIER' | 'ADMIN';

export type BookingStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'CHECKED_OUT'
  | 'RETURNED'
  | 'COMPLETED'
  | 'DISPUTED'
  | 'REJECTED'
  | 'CANCELLED'
  | 'NO_SHOW';

export type QualificationStatus = 'VERIFIED' | 'PENDING' | 'REJECTED' | 'EXPIRED';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: OrgRole;
  department: string;
  weeklyUsedHours: number;
  maxWeeklyHours: number;
  strikes: number;
  avatarInitials: string;
}

export interface ResourcePolicy {
  maxHoursPerWeek: number;
  maxDurationHours: number;
  advanceBookingDays: number;
  approvalRequired: boolean;
  bufferMinutes: number;
}

export interface Resource {
  id: string;
  name: string;
  orgName: string;
  city: string;
  category: 'CNC' | 'Microscope' | '3D Printer' | 'Laser' | 'Test Rig';
  location: string;
  rateLabel: string;
  nextSlot: string;
  imageUrl: string;
  description: string;
  ownerName: string;
  requiredQualifications: string[];
  policy: ResourcePolicy;
  checklist: string[];
}

export interface Qualification {
  id: string;
  userId: string;
  userName: string;
  title: string;
  issuer: string;
  status: QualificationStatus;
  submittedAt: string;
  expiresAt?: string;
  rejectionReason?: string;
  evidenceUrl: string;
  checks: {
    nameMatches: boolean;
    notExpired: boolean;
    issuerRecognized: boolean;
  };
}

export interface BookingTimelineEvent {
  label: string;
  timestamp: string;
  done: boolean;
}

export interface Booking {
  id: string;
  resourceId: string;
  resourceName: string;
  resourceLocation: string;
  resourceImageUrl: string;
  userId: string;
  userName: string;
  ownerName: string;
  purpose: string;
  dateLabel: string;
  timeRange: string;
  hours: number;
  fairShareScore: number;
  status: BookingStatus;
  timeline: BookingTimelineEvent[];
  preUsePhotos?: string[];
  postUsePhotos?: string[];
  aiSummary?: {
    overall: 'no_change' | 'minor_wear' | 'possible_damage';
    message: string;
    confidence: number;
  };
}

export interface Incident {
  id: string;
  bookingId: string;
  resourceName: string;
  reportedBy: string;
  title: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'OPEN' | 'UNDER_REVIEW' | 'RESOLVED' | 'DISMISSED';
  reportedAt: string;
}

export interface AuditEntry {
  seq: number;
  time: string;
  action: 'BOOKING' | 'HANDOFF' | 'UPDATE' | 'QUALIFICATION' | 'INCIDENT';
  entity: string;
  hash: string;
  prevHash: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  timeAgo: string;
  type: 'success' | 'warning' | 'info';
  read: boolean;
}
