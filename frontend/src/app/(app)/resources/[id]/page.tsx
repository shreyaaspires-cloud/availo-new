'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, ChevronDown } from 'lucide-react';
import { useBenchStore } from '@/lib/store';

export default function ResourceDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const resource = useBenchStore((s) => s.resources.find((r) => r.id === params.id));
  const createBooking = useBenchStore((s) => s.createBooking);
  const showToast = useBenchStore((s) => s.showToast);

  const [activeTab, setActiveTab] = useState<'Overview' | 'Calendar' | 'Requirements' | 'Reviews'>('Overview');
  const [selectedDay, setSelectedDay] = useState(1);
  const [hours, setHours] = useState(2);
  const [purpose, setPurpose] = useState('Academic & research project');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!resource) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
        <p className="font-bold text-slate-900">Resource not found</p>
        <Link href="/resources" className="text-sm text-blue-600 hover:underline">
          Back to Resources
        </Link>
      </div>
    );
  }

  const handleBook = () => {
    setErrorMsg(null);
    const res = createBooking({
      resourceId: resource.id,
      dateLabel: `Mon, Dec ${selectedDay}`,
      timeRange: '3:00 PM – 5:00 PM',
      hours,
      purpose,
    });
    if (!res.success) {
      setErrorMsg(res.message);
      showToast(res.message, 'error');
      return;
    }
    router.push('/bookings');
  };

  return (
    <div className="space-y-6">
      <Link
        href="/resources"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Resources
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Main Content */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            <img
              src={resource.imageUrl}
              alt={resource.name}
              className="w-full sm:w-44 h-32 object-cover rounded-xl border border-slate-200"
            />
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-slate-900">{resource.name}</h1>
              <p className="text-sm text-slate-500">
                {resource.orgName}, {resource.city}
              </p>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Eligible
              </span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-6 border-b border-slate-200 text-sm font-semibold">
            {(['Overview', 'Calendar', 'Requirements', 'Reviews'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTab(t)}
                className={`pb-3 border-b-2 transition-colors cursor-pointer ${
                  activeTab === t
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {activeTab === 'Overview' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-bold text-slate-900 mb-3">Specifications</h2>
                <div className="grid grid-cols-2 gap-y-2.5 text-sm max-w-md">
                  <span className="text-slate-500">Category</span>
                  <span className="font-medium text-slate-900">: {resource.category}</span>
                  <span className="text-slate-500">Location</span>
                  <span className="font-medium text-slate-900">: {resource.location}</span>
                  <span className="text-slate-500">Max Booking</span>
                  <span className="font-medium text-slate-900">: {resource.policy.maxDurationHours} hours</span>
                  <span className="text-slate-500">Rate</span>
                  <span className="font-medium text-slate-900">: {resource.rateLabel}</span>
                </div>
              </div>

              <div>
                <h2 className="font-bold text-slate-900 mb-2">Description</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{resource.description}</p>
              </div>
            </div>
          )}

          {activeTab === 'Calendar' && (
            <div className="text-sm text-slate-600">
              Next available slot: <strong className="text-slate-900">{resource.nextSlot}</strong>
            </div>
          )}

          {activeTab === 'Requirements' && (
            <ul className="space-y-2 text-sm text-slate-700">
              {resource.requiredQualifications.map((q) => (
                <li key={q} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {q}
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'Reviews' && (
            <p className="text-sm text-slate-500">4.9 / 5.0 average condition rating across 42 handoffs.</p>
          )}
        </div>

        {/* Right Booking Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <h2 className="font-bold text-slate-900">Eligibility Checklist</h2>
            <div className="space-y-3">
              {resource.requiredQualifications.map((req) => (
                <div key={req} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{req}</p>
                    <p className="text-xs text-slate-500">Verified</p>
                  </div>
                </div>
              ))}
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                {errorMsg}
              </div>
            )}

            <button
              type="button"
              onClick={handleBook}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              Book a Slot
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900">Usage Policy</span>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              Max {resource.policy.maxDurationHours}h / {resource.policy.maxHoursPerWeek}h wk
              <ChevronDown className="w-4 h-4" />
            </span>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <h3 className="font-bold text-slate-900 text-sm">Select Date &amp; Time</h3>
            <p className="text-sm font-semibold text-slate-800">Mon, Dec {selectedDay}, 2025</p>

            <div className="grid grid-cols-7 gap-1 text-center text-xs">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, idx) => {
                const day = idx + 1;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={`py-1.5 rounded-lg cursor-pointer ${
                      selectedDay === day
                        ? 'bg-blue-600 text-white font-bold'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-[10px] opacity-75">{d}</div>
                    <div>{day}</div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="block text-xs font-medium text-slate-600">
                Duration (hours)
              </label>
              <input
                type="number"
                min={1}
                max={resource.policy.maxDurationHours}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm"
              />
              <label className="block text-xs font-medium text-slate-600">
                Purpose
              </label>
              <input
                type="text"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
