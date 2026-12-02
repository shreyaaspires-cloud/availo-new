import { create } from 'zustand';
import {
  User,
  Resource,
  ResourcePolicy,
  Qualification,
  Booking,
  Incident,
  AuditEntry,
  NotificationItem,
} from '@/types';
import {
  DEMO_USERS,
  INITIAL_RESOURCES,
  INITIAL_QUALIFICATIONS,
  INITIAL_BOOKINGS,
  INITIAL_INCIDENTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_NOTIFICATIONS,
} from '@/lib/mockData';

let toastTimer: ReturnType<typeof setTimeout> | null = null;

interface BenchShareState {
  currentUser: User | null;
  users: User[];
  resources: Resource[];
  qualifications: Qualification[];
  bookings: Booking[];
  incidents: Incident[];
  auditLogs: AuditEntry[];
  notifications: NotificationItem[];
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;

  login: (email: string, password: string) => { success: boolean; message: string };
  register: (name: string, email: string, password: string) => { success: boolean; message: string };
  logout: () => void;
  quickDemoLogin: (key?: 'MEMBER' | 'OWNER' | 'VERIFIER') => void;

  createBooking: (data: {
    resourceId: string;
    dateLabel: string;
    timeRange: string;
    hours: number;
    purpose: string;
  }) => { success: boolean; message: string };
  approveBooking: (bookingId: string) => void;
  rejectBooking: (bookingId: string) => void;
  completeHandoff: (bookingId: string, type: 'PRE_USE' | 'POST_USE') => void;
  confirmReturn: (bookingId: string) => void;

  submitQualification: (title: string, issuer: string) => void;
  reviewQualification: (id: string, decision: 'VERIFIED' | 'REJECTED', expiresAt?: string) => void;

  updateResourcePolicy: (resourceId: string, policy: ResourcePolicy) => void;
  reportIncident: (bookingId: string, resourceName: string, title: string) => void;
  resolveIncident: (id: string) => void;

  markAllNotificationsRead: () => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  clearToast: () => void;
}

export const useBenchStore = create<BenchShareState>((set, get) => ({
  currentUser: DEMO_USERS.MEMBER,
  users: Object.values(DEMO_USERS),
  resources: INITIAL_RESOURCES,
  qualifications: INITIAL_QUALIFICATIONS,
  bookings: INITIAL_BOOKINGS,
  incidents: INITIAL_INCIDENTS,
  auditLogs: INITIAL_AUDIT_LOGS,
  notifications: INITIAL_NOTIFICATIONS,
  toast: null,

  login: (email, password) => {
    const user = get().users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!user) {
      return { success: false, message: 'Account not found. Try tejas@benchshare.io' };
    }
    if (user.password !== password) {
      return { success: false, message: 'Incorrect password.' };
    }
    set({ currentUser: user });
    get().showToast(`Welcome back, ${user.name}!`);
    return { success: true, message: 'Signed in' };
  },

  register: (name, email, password) => {
    const exists = get().users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (exists) {
      return { success: false, message: 'Email already registered.' };
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: 'MEMBER',
      department: 'Research Lab',
      weeklyUsedHours: 0,
      maxWeeklyHours: 8,
      strikes: 0,
      avatarInitials: name.trim().charAt(0).toUpperCase(),
    };
    set((s) => ({
      users: [...s.users, newUser],
      currentUser: newUser,
    }));
    get().showToast('Account created!');
    return { success: true, message: 'Registered' };
  },

  logout: () => {
    set({ currentUser: null });
    get().showToast('Signed out', 'info');
  },

  quickDemoLogin: (key = 'MEMBER') => {
    const user = DEMO_USERS[key] || DEMO_USERS.MEMBER;
    set({ currentUser: user });
    get().showToast(`Signed in as ${user.name}`);
  },

  createBooking: (data) => {
    const user = get().currentUser;
    if (!user) return { success: false, message: 'Please sign in first.' };
    const resource = get().resources.find((r) => r.id === data.resourceId);
    if (!resource) return { success: false, message: 'Resource not found.' };

    if (data.hours > resource.policy.maxDurationHours) {
      return {
        success: false,
        message: `POLICY_VIOLATION: Max ${resource.policy.maxDurationHours}h per booking.`,
      };
    }

    if (user.weeklyUsedHours + data.hours > resource.policy.maxHoursPerWeek) {
      return {
        success: false,
        message: `POLICY_VIOLATION: Weekly cap (${resource.policy.maxHoursPerWeek}h) exceeded.`,
      };
    }

    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      resourceId: resource.id,
      resourceName: resource.name,
      resourceLocation: resource.location,
      resourceImageUrl: resource.imageUrl,
      userId: user.id,
      userName: user.name,
      ownerName: resource.ownerName,
      purpose: data.purpose || 'Research Project',
      dateLabel: data.dateLabel,
      timeRange: data.timeRange,
      hours: data.hours,
      fairShareScore: 95,
      status: resource.policy.approvalRequired ? 'PENDING' : 'CONFIRMED',
      timeline: [{ label: 'Booked', timestamp: 'Just now', done: true }],
    };

    const nextSeq = (get().auditLogs[0]?.seq ?? 1284) + 1;
    const newAudit: AuditEntry = {
      seq: nextSeq,
      time: 'Just now',
      action: 'BOOKING',
      entity: 'booking',
      hash: Math.random().toString(16).slice(2, 14),
      prevHash: get().auditLogs[0]?.hash ?? 'a3f9c12e88b0',
    };

    set((s) => ({
      bookings: [newBooking, ...s.bookings],
      auditLogs: [newAudit, ...s.auditLogs],
      currentUser: s.currentUser
        ? { ...s.currentUser, weeklyUsedHours: s.currentUser.weeklyUsedHours + data.hours }
        : null,
    }));

    get().showToast(
      resource.policy.approvalRequired
        ? 'Booking submitted for owner approval'
        : 'Booking confirmed!'
    );
    return { success: true, message: 'Booking created' };
  },

  approveBooking: (bookingId) => {
    set((s) => ({
      bookings: s.bookings.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              status: 'CONFIRMED',
              timeline: [...b.timeline, { label: 'Approved', timestamp: 'Just now', done: true }],
            }
          : b
      ),
    }));
    get().showToast('Booking approved');
  },

  rejectBooking: (bookingId) => {
    set((s) => ({
      bookings: s.bookings.map((b) =>
        b.id === bookingId ? { ...b, status: 'REJECTED' } : b
      ),
    }));
    get().showToast('Booking rejected', 'info');
  },

  completeHandoff: (bookingId, type) => {
    set((s) => ({
      bookings: s.bookings.map((b) => {
        if (b.id !== bookingId) return b;
        if (type === 'PRE_USE') {
          return {
            ...b,
            status: 'CHECKED_OUT',
            timeline: [
              ...b.timeline,
              { label: 'Pre-use Handoff', timestamp: 'Just now', done: true },
            ],
          };
        }
        return {
          ...b,
          status: 'RETURNED',
          timeline: [
            ...b.timeline,
            { label: 'Returned', timestamp: 'Just now', done: true },
          ],
        };
      }),
    }));
    get().showToast(
      type === 'PRE_USE' ? 'Pre-use handoff submitted!' : 'Post-use return submitted!'
    );
  },

  confirmReturn: (bookingId) => {
    set((s) => ({
      bookings: s.bookings.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              status: 'COMPLETED',
              timeline: [
                ...b.timeline,
                { label: 'Completed', timestamp: 'Just now', done: true },
              ],
            }
          : b
      ),
    }));
    get().showToast('Return confirmed & booking completed!');
  },

  submitQualification: (title, issuer) => {
    const user = get().currentUser;
    if (!user) return;
    const newQual: Qualification = {
      id: `qual-${Date.now()}`,
      userId: user.id,
      userName: user.name,
      title,
      issuer,
      status: 'PENDING',
      submittedAt: 'Just now',
      evidenceUrl:
        'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
      checks: {
        nameMatches: true,
        notExpired: true,
        issuerRecognized: true,
      },
    };
    set((s) => ({ qualifications: [newQual, ...s.qualifications] }));
    get().showToast(`Submitted ${title} for verification`);
  },

  reviewQualification: (id, decision, expiresAt) => {
    set((s) => ({
      qualifications: s.qualifications.map((q) =>
        q.id === id
          ? {
              ...q,
              status: decision,
              expiresAt: decision === 'VERIFIED' ? expiresAt || '14/03/2027' : q.expiresAt,
              rejectionReason: decision === 'REJECTED' ? 'Verification declined' : undefined,
            }
          : q
      ),
    }));
    get().showToast(
      decision === 'VERIFIED' ? 'Qualification approved' : 'Qualification rejected',
      decision === 'VERIFIED' ? 'success' : 'info'
    );
  },

  updateResourcePolicy: (resourceId, policy) => {
    set((s) => ({
      resources: s.resources.map((r) =>
        r.id === resourceId ? { ...r, policy } : r
      ),
    }));
    get().showToast('Usage policy saved');
  },

  reportIncident: (bookingId, resourceName, title) => {
    const user = get().currentUser;
    const newInc: Incident = {
      id: `inc-${Date.now()}`,
      bookingId,
      resourceName,
      reportedBy: user?.name || 'Member',
      title,
      severity: 'MEDIUM',
      status: 'OPEN',
      reportedAt: 'Just now',
    };
    set((s) => ({ incidents: [newInc, ...s.incidents] }));
    get().showToast('Incident reported to owner', 'info');
  },

  resolveIncident: (id) => {
    set((s) => ({
      incidents: s.incidents.map((i) =>
        i.id === id ? { ...i, status: 'RESOLVED' } : i
      ),
    }));
    get().showToast('Incident resolved');
  },

  markAllNotificationsRead: () => {
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    }));
    get().showToast('All notifications marked read', 'info');
  },

  showToast: (message, type = 'success') => {
    if (toastTimer) clearTimeout(toastTimer);
    set({ toast: { message, type } });
    toastTimer = setTimeout(() => {
      set({ toast: null });
      toastTimer = null;
    }, 3500);
  },

  clearToast: () => {
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = null;
    set({ toast: null });
  },
}));
