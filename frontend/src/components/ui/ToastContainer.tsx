'use client';

import { useBenchStore } from '@/lib/store';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export function ToastContainer() {
  const toast = useBenchStore((s) => s.toast);
  const clearToast = useBenchStore((s) => s.clearToast);

  if (!toast) return null;

  const styles =
    toast.type === 'error'
      ? 'bg-red-600 text-white'
      : toast.type === 'info'
        ? 'bg-slate-900 text-white'
        : 'bg-emerald-600 text-white';

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-sm font-medium animate-in fade-in slide-in-from-bottom-2"
    >
      <div className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-lg ${styles}`}>
        {toast.type === 'error' ? (
          <AlertCircle className="w-4 h-4 shrink-0" />
        ) : toast.type === 'info' ? (
          <Info className="w-4 h-4 shrink-0" />
        ) : (
          <CheckCircle2 className="w-4 h-4 shrink-0" />
        )}
        <span>{toast.message}</span>
        <button
          type="button"
          onClick={clearToast}
          aria-label="Close notification"
          className="ml-2 opacity-80 hover:opacity-100 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
