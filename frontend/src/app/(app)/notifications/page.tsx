'use client';

import { CheckCircle2, Clock } from 'lucide-react';
import { useBenchStore } from '@/lib/store';

export default function NotificationsPage() {
  const notifications = useBenchStore((s) => s.notifications);
  const markAllNotificationsRead = useBenchStore((s) => s.markAllNotificationsRead);

  return (
    <div className="max-w-2xl space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-slate-900">Notifications</h1>
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
          >
            Mark all read
          </button>
        </div>

        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-2xl border flex items-center gap-3.5 ${
                n.read
                  ? 'bg-slate-50 border-slate-100 opacity-75'
                  : 'bg-white border-slate-200'
              }`}
            >
              {n.type === 'success' ? (
                <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
              )}

              <div>
                <p className="text-sm font-bold text-slate-900">{n.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{n.timeAgo}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
