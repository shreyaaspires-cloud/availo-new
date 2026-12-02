'use client';

import { useState } from 'react';
import { Plus, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { useBenchStore } from '@/lib/store';

export default function QualificationsPage() {
  const qualifications = useBenchStore((s) => s.qualifications);
  const currentUser = useBenchStore((s) => s.currentUser);
  const submitQualification = useBenchStore((s) => s.submitQualification);

  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('Cleanroom ISO-5');
  const [issuer, setIssuer] = useState('TechSafe Academy');

  const myQuals = qualifications.filter(
    (q) => q.userId === (currentUser?.id ?? 'user-tejas')
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim()) return;
    submitQualification(title.trim(), issuer.trim());
    setIsOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900">My Qualifications</h1>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Submit New
        </button>
      </div>

      {isOpen && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Certification Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Issuer
            </label>
            <input
              type="text"
              value={issuer}
              onChange={(e) => setIssuer(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl cursor-pointer"
          >
            Submit Evidence
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {myQuals.map((q) => (
          <div
            key={q.id}
            className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs"
          >
            <div className="h-32 bg-slate-50 border border-slate-100 rounded-xl overflow-hidden">
              <img
                src={q.evidenceUrl}
                alt={q.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-2">
              <h3 className="font-bold text-slate-900">{q.title}</h3>

              {q.status === 'VERIFIED' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified
                </span>
              )}
              {q.status === 'PENDING' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">
                  <Clock className="w-3.5 h-3.5" />
                  Pending
                </span>
              )}
              {q.status === 'REJECTED' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-50 text-red-700">
                  <XCircle className="w-3.5 h-3.5" />
                  Rejected
                </span>
              )}

              <div className="text-xs text-slate-500 space-y-0.5 pt-1">
                {q.expiresAt && <p>Expires: {q.expiresAt}</p>}
                {q.status === 'PENDING' && <p>Submitted: {q.submittedAt}</p>}
                {q.rejectionReason && <p>Reason: {q.rejectionReason}</p>}
                <p>Issuer: {q.issuer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
