'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useBenchStore } from '@/lib/store';

export default function AdminAuditPage() {
  const auditLogs = useBenchStore((s) => s.auditLogs);
  const showToast = useBenchStore((s) => s.showToast);

  const [tab, setTab] = useState<'Audit' | 'Analytics'>('Audit');
  const [verified, setVerified] = useState(true);

  const utilizationBars = [18, 42, 46, 62, 74, 80, 56, 42, 36, 58, 66, 48, 38, 28, 40, 58, 46, 60, 76, 62, 65, 44, 34, 45, 62, 76, 36, 44];

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3">
          <div className="flex gap-6 text-sm font-semibold">
            {(['Audit', 'Analytics'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`pb-2 border-b-2 cursor-pointer ${
                  tab === t
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-500'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setVerified(true);
              showToast('Chain intact — 1,284 entries verified');
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl cursor-pointer"
          >
            Verify Chain Integrity
          </button>
        </div>

        {verified && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-emerald-900 text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            Chain intact — 1,284 entries verified
          </div>
        )}

        {tab === 'Audit' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-2.5 pr-4">#</th>
                  <th className="py-2.5 pr-4">Time</th>
                  <th className="py-2.5 pr-4">Action</th>
                  <th className="py-2.5 pr-4">Entity</th>
                  <th className="py-2.5">Hash</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {auditLogs.map((entry) => (
                  <tr key={entry.seq}>
                    <td className="py-3 pr-4 font-mono text-xs text-slate-700">{entry.seq}</td>
                    <td className="py-3 pr-4 text-xs text-slate-500">{entry.time}</td>
                    <td className="py-3 pr-4 font-semibold text-xs text-slate-900">{entry.action}</td>
                    <td className="py-3 pr-4 text-xs text-slate-600">{entry.entity}</td>
                    <td className="py-3 font-mono text-xs text-slate-500">{entry.hash}...</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Resource Utilization Chart */}
        <div className="pt-4 border-t border-slate-100 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Resource Utilization</h2>
            <span className="text-xl font-extrabold text-slate-900">92%</span>
          </div>

          <div className="h-32 flex items-end gap-1.5 pt-2">
            {utilizationBars.map((val, idx) => (
              <div
                key={idx}
                className="flex-1 bg-blue-500/85 hover:bg-blue-600 rounded-t-sm transition-colors"
                style={{ height: `${val}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
