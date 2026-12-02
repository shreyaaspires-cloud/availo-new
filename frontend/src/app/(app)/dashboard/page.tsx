'use client';

import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { useBenchStore } from '@/lib/store';

export default function DashboardPage() {
  const currentUser = useBenchStore((s) => s.currentUser);
  const bookings = useBenchStore((s) => s.bookings);
  const qualifications = useBenchStore((s) => s.qualifications);

  const myBookings = bookings.filter(
    (b) => b.userId === (currentUser?.id ?? 'user-tejas')
  );
  const pendingQuals = qualifications.filter(
    (q) => q.userId === (currentUser?.id ?? 'user-tejas') && q.status === 'PENDING'
  ).length;

  const used = currentUser?.weeklyUsedHours ?? 5;
  const max = currentUser?.maxWeeklyHours ?? 8;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Hello, {currentUser?.name.split(' ')[0] ?? 'Tejas'}! 👋
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Here&apos;s what&apos;s happening with your bookings.
        </p>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500">Upcoming Bookings</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-2">
            {myBookings.length}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Hours This Week</p>
            <p className="text-3xl font-extrabold text-slate-900 mt-2">
              {used}/{max}
            </p>
          </div>
          <div className="w-11 h-11 rounded-full border-4 border-blue-600 border-t-slate-200 flex items-center justify-center text-[10px] font-bold text-blue-700">
            {Math.round((used / max) * 100)}%
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500">Strikes</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-2">
            {currentUser?.strikes ?? 0}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500">Pending Verifications</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-2">
            {pendingQuals}
          </p>
        </div>
      </div>

      {/* Bottom 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Action Needed */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">Action Needed</h2>
            <p className="text-sm font-medium text-slate-800 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
              <span>
                Pre-use handoff due in <span className="text-red-600 font-bold">1h</span>
              </span>
            </p>
            <p className="text-xs text-blue-600 font-medium">CNC Router – Lab 2</p>
          </div>

          <div className="flex justify-end">
            <Link
              href={`/bookings/${myBookings[0]?.id ?? 'bk-101'}/handoff/PRE_USE`}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Start Handoff
            </Link>
          </div>
        </div>

        {/* Upcoming Bookings */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Upcoming Bookings</h2>

          <div className="space-y-3">
            {myBookings.slice(0, 3).map((bk) => (
              <Link
                key={bk.id}
                href={`/bookings/${bk.id}`}
                className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={bk.resourceImageUrl}
                    alt={bk.resourceName}
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{bk.resourceName}</p>
                    <p className="text-xs text-slate-500">
                      {bk.dateLabel}, {bk.timeRange}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    bk.status === 'CONFIRMED' || bk.status === 'CHECKED_OUT'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {bk.status === 'CHECKED_OUT' ? 'Confirmed' : bk.status}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
