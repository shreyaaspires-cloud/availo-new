'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { useBenchStore } from '@/lib/store';

export default function BookingDetailPage() {
  const params = useParams<{ id: string }>();
  const booking = useBenchStore((s) => s.bookings.find((b) => b.id === params.id));
  const reportIncident = useBenchStore((s) => s.reportIncident);

  if (!booking) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
        <p className="font-bold text-slate-900">Booking not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={booking.resourceImageUrl}
            alt={booking.resourceName}
            className="w-24 h-16 rounded-xl object-cover"
          />
          <div>
            <h1 className="text-xl font-bold text-slate-900">{booking.resourceName}</h1>
            <p className="text-sm text-slate-500">
              {booking.dateLabel}, {booking.timeRange}
            </p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 self-start sm:self-center">
          {booking.status === 'CHECKED_OUT' ? 'Checked Out' : booking.status}
        </span>
      </div>

      {/* Timeline + Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          {booking.timeline.map((step, idx) => (
            <div key={step.label} className="flex items-start gap-4 relative">
              {idx < booking.timeline.length - 1 && (
                <div className="w-0.5 h-10 bg-blue-200 absolute left-2.5 top-6" />
              )}
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                  step.done ? 'bg-blue-600 text-white' : 'bg-emerald-500 text-white'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-900">{step.label}</p>
                  <p className="text-xs text-slate-400">{step.timestamp}</p>
                </div>
                {step.label === 'Pre-use Handoff' && booking.preUsePhotos?.[0] && (
                  <img
                    src={booking.preUsePhotos[0]}
                    alt="Pre-use proof"
                    className="w-12 h-10 rounded-lg object-cover border border-slate-200"
                  />
                )}
              </div>
            </div>
          ))}

          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
            <Link
              href={`/bookings/${booking.id}/handoff/PRE_USE`}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl"
            >
              Pre-Use Handoff
            </Link>
            <Link
              href={`/bookings/${booking.id}/handoff/POST_USE`}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl"
            >
              Post-Use Return &amp; AI Compare
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5 self-start">
          <h2 className="text-lg font-bold text-slate-900">Booking Info</h2>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-bold text-slate-900">Purpose</p>
              <p className="text-slate-600">{booking.purpose}</p>
            </div>
            <div>
              <p className="font-bold text-slate-900">Owner</p>
              <p className="text-slate-600">{booking.ownerName}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              reportIncident(
                booking.id,
                booking.resourceName,
                'Issue reported from booking timeline'
              )
            }
            className="w-full py-2.5 border border-blue-200 text-blue-600 hover:bg-blue-50 text-sm font-semibold rounded-xl cursor-pointer"
          >
            Report Issue
          </button>
        </div>
      </div>
    </div>
  );
}
