'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useBenchStore } from '@/lib/store';

export default function VerifierQueuePage() {
  const qualifications = useBenchStore((s) => s.qualifications);
  const reviewQualification = useBenchStore((s) => s.reviewQualification);

  const pending = qualifications.filter((q) => q.status === 'PENDING');
  const [selectedId, setSelectedId] = useState<string>(pending[0]?.id ?? '');
  const [expiry, setExpiry] = useState('14/03/2027');

  const active = pending.find((p) => p.id === selectedId) || pending[0];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">
        Qualification Review Queue
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Queue List */}
        <div className="lg:col-span-5 space-y-3">
          {pending.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 text-sm text-slate-500">
              All pending qualifications have been reviewed.
            </div>
          ) : (
            pending.map((item) => {
              const isSelected = active?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50 border-blue-200'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <p className="font-bold text-sm text-slate-900">{item.userName}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{item.title}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{item.submittedAt}</p>
                </button>
              );
            })
          )}
        </div>

        {/* Right Review Panel */}
        <div className="lg:col-span-7">
          {active ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <h2 className="text-lg font-bold text-slate-900">
                {active.title} Certificate
              </h2>

              <div className="h-44 rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                <img
                  src={active.evidenceUrl}
                  alt={active.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Name matches
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Not expired
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Issuer recognized
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => reviewQualification(active.id, 'REJECTED')}
                  className="py-2.5 bg-red-50 hover:bg-red-100 text-red-700 font-semibold text-sm rounded-xl cursor-pointer"
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => reviewQualification(active.id, 'VERIFIED', expiry)}
                  className="py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl cursor-pointer"
                >
                  Approve
                </button>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-slate-100 text-sm">
                <span className="text-slate-500">Expiry:</span>
                <input
                  type="text"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium"
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
