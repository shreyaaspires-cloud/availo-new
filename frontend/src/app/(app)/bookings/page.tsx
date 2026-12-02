'use client';

import Link from 'next/link';
import { useBenchStore } from '@/lib/store';

export default function BookingsListPage() {
  const bookings = useBenchStore((s) => s.bookings);
  const currentUser = useBenchStore((s) => s.currentUser);

  const myBookings = bookings.filter(
    (b) => b.userId === (currentUser?.id ?? 'user-tejas')
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">My Bookings</h1>
        <Link
          href="/resources"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl"
        >
          New Booking
        </Link>
      </div>

      <div className="space-y-3">
        {myBookings.map((bk) => (
          <Link
            key={bk.id}
            href={`/bookings/${bk.id}`}
            className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-sm transition-shadow"
          >
            <div className="flex items-center gap-4">
              <img
                src={bk.resourceImageUrl}
                alt={bk.resourceName}
                className="w-16 h-12 rounded-xl object-cover"
              />
              <div>
                <h3 className="font-bold text-slate-900">{bk.resourceName}</h3>
                <p className="text-xs text-slate-500">
                  {bk.dateLabel}, {bk.timeRange} • {bk.purpose}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                {bk.status.replace('_', ' ')}
              </span>
              <span className="text-xs font-semibold text-blue-600">View Timeline →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
