'use client';

import { useState } from 'react';
import { useBenchStore } from '@/lib/store';

export default function OwnerPage() {
  const resources = useBenchStore((s) => s.resources);
  const bookings = useBenchStore((s) => s.bookings);
  const incidents = useBenchStore((s) => s.incidents);
  const approveBooking = useBenchStore((s) => s.approveBooking);
  const rejectBooking = useBenchStore((s) => s.rejectBooking);
  const resolveIncident = useBenchStore((s) => s.resolveIncident);
  const updateResourcePolicy = useBenchStore((s) => s.updateResourcePolicy);

  const [section, setSection] = useState<'approvals' | 'editor'>('approvals');
  const [subTab, setSubTab] = useState<'Approvals' | 'Calendar' | 'Incidents'>('Approvals');
  const [editorTab, setEditorTab] = useState<'Details' | 'Requirements' | 'Usage Policy' | 'Checklist'>('Usage Policy');

  const targetResource = resources[0];
  const [maxHoursPerWeek, setMaxHoursPerWeek] = useState(targetResource.policy.maxHoursPerWeek);
  const [maxDurationHours, setMaxDurationHours] = useState(targetResource.policy.maxDurationHours);
  const [advanceBookingDays, setAdvanceBookingDays] = useState(targetResource.policy.advanceBookingDays);
  const [approvalRequired, setApprovalRequired] = useState(targetResource.policy.approvalRequired);
  const [bufferMinutes, setBufferMinutes] = useState(targetResource.policy.bufferMinutes);

  const pendingApprovals = bookings.filter((b) => b.status === 'PENDING');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Owner Workspace</h1>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSection('approvals')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
              section === 'approvals'
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            Approvals &amp; Incidents
          </button>
          <button
            type="button"
            onClick={() => setSection('editor')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
              section === 'editor'
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            Resource Editor
          </button>
        </div>
      </div>

      {section === 'approvals' ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex gap-6 border-b border-slate-200 text-sm font-semibold">
            {(['Approvals', 'Calendar', 'Incidents'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSubTab(t)}
                className={`pb-3 border-b-2 cursor-pointer ${
                  subTab === t
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {subTab === 'Approvals' && (
            <div className="space-y-4">
              {pendingApprovals.length === 0 ? (
                <p className="text-sm text-slate-500">No pending requests.</p>
              ) : (
                pendingApprovals.map((bk) => (
                  <div
                    key={bk.id}
                    className="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{bk.userName}</p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Request: {bk.resourceName}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Fair-share: {bk.fairShareScore}%
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => approveBooking(bk.id)}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => rejectBooking(bk.id)}
                        className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold rounded-xl cursor-pointer"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))
              )}

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h2 className="font-bold text-slate-900 text-sm">Incidents</h2>
                {incidents.map((inc) => (
                  <div
                    key={inc.id}
                    className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-bold text-sm text-slate-900">{inc.title}</p>
                      <p className="text-xs text-slate-500">{inc.resourceName}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => resolveIncident(inc.id)}
                      className="px-4 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold rounded-xl cursor-pointer"
                    >
                      {inc.status === 'RESOLVED' ? 'Resolved' : 'Review'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {subTab === 'Calendar' && (
            <p className="text-sm text-slate-600">
              All upcoming confirmed slots are synced with Lab 2 &amp; Research Lab calendars.
            </p>
          )}

          {subTab === 'Incidents' && (
            <div className="space-y-3">
              {incidents.map((inc) => (
                <div
                  key={inc.id}
                  className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between"
                >
                  <div>
                    <p className="font-bold text-sm text-slate-900">{inc.title}</p>
                    <p className="text-xs text-slate-500">
                      {inc.resourceName} • {inc.reportedBy}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                    {inc.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6 max-w-2xl">
          <div className="flex gap-6 border-b border-slate-200 text-sm font-semibold">
            {(['Details', 'Requirements', 'Usage Policy', 'Checklist'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setEditorTab(t)}
                className={`pb-3 border-b-2 cursor-pointer ${
                  editorTab === t
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <h2 className="text-lg font-bold text-slate-900">{editorTab}</h2>

          {editorTab === 'Usage Policy' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4 p-3 rounded-xl border border-slate-100">
                <span className="text-sm font-medium text-slate-700">Max Hours / Week</span>
                <select
                  value={maxHoursPerWeek}
                  onChange={(e) => setMaxHoursPerWeek(Number(e.target.value))}
                  className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm w-36"
                >
                  <option value={4}>4</option>
                  <option value={8}>8</option>
                  <option value={12}>12</option>
                </select>
              </div>

              <div className="flex items-center justify-between gap-4 p-3 rounded-xl border border-slate-100">
                <span className="text-sm font-medium text-slate-700">Max Duration</span>
                <select
                  value={maxDurationHours}
                  onChange={(e) => setMaxDurationHours(Number(e.target.value))}
                  className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm w-36"
                >
                  <option value={2}>2 hours</option>
                  <option value={4}>4 hours</option>
                  <option value={6}>6 hours</option>
                </select>
              </div>

              <div className="flex items-center justify-between gap-4 p-3 rounded-xl border border-slate-100">
                <span className="text-sm font-medium text-slate-700">Advance Booking</span>
                <select
                  value={advanceBookingDays}
                  onChange={(e) => setAdvanceBookingDays(Number(e.target.value))}
                  className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm w-36"
                >
                  <option value={7}>7 days</option>
                  <option value={14}>14 days</option>
                  <option value={30}>30 days</option>
                </select>
              </div>

              <div className="flex items-center justify-between gap-4 p-3 rounded-xl border border-slate-100">
                <span className="text-sm font-medium text-slate-700">Approval Required</span>
                <input
                  type="checkbox"
                  checked={approvalRequired}
                  onChange={(e) => setApprovalRequired(e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
              </div>

              <div className="flex items-center justify-between gap-4 p-3 rounded-xl border border-slate-100">
                <span className="text-sm font-medium text-slate-700">Buffer Time</span>
                <select
                  value={bufferMinutes}
                  onChange={(e) => setBufferMinutes(Number(e.target.value))}
                  className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm w-36"
                >
                  <option value={15}>15 mins</option>
                  <option value={30}>30 mins</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSection('approvals')}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateResourcePolicy(targetResource.id, {
                      maxHoursPerWeek,
                      maxDurationHours,
                      advanceBookingDays,
                      approvalRequired,
                      bufferMinutes,
                    })
                  }
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {editorTab !== 'Usage Policy' && (
            <p className="text-sm text-slate-600">
              Editing <strong>{targetResource.name}</strong> ({targetResource.location}).
            </p>
          )}
        </div>
      )}
    </div>
  );
}
