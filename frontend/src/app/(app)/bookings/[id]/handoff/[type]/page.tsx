'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Check, Camera, AlertTriangle } from 'lucide-react';
import { useBenchStore } from '@/lib/store';

export default function HandoffWizardPage() {
  const params = useParams<{ id: string; type: string }>();
  const router = useRouter();
  const booking = useBenchStore((s) => s.bookings.find((b) => b.id === params.id));
  const completeHandoff = useBenchStore((s) => s.completeHandoff);
  const confirmReturn = useBenchStore((s) => s.confirmReturn);
  const reportIncident = useBenchStore((s) => s.reportIncident);

  const isPostUse = params.type === 'POST_USE';
  const [step, setStep] = useState(1);
  const [checks, setChecks] = useState([true, true, true]);
  const [photoCount, setPhotoCount] = useState(3);
  const [notes, setNotes] = useState('Equipment clean and calibrated.');
  const [signed, setSigned] = useState(true);
  const [sliderPos, setSliderPos] = useState(50);

  const checklistItems = [
    'Emergency stop works',
    'Tool bits secured',
    'Work area clean',
  ];

  const handleFinish = () => {
    if (!booking) return;
    completeHandoff(booking.id, isPostUse ? 'POST_USE' : 'PRE_USE');
    if (isPostUse) {
      confirmReturn(booking.id);
    }
    router.push(`/bookings/${booking.id}`);
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-6 shadow-xs">
        {/* Stepper */}
        <div className="flex items-center justify-between px-4">
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                  step === num
                    ? 'border-blue-600 text-blue-600 bg-blue-50'
                    : step > num
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 text-slate-400'
                }`}
              >
                {num}
              </div>
            </div>
          ))}
        </div>

        {/* Step 1: Checklist */}
        {step === 1 && (
          <div className="space-y-4">
            <h1 className="text-xl font-bold text-slate-900">
              {isPostUse ? 'Post-use Checklist' : 'Pre-use Checklist'}
            </h1>
            <div className="space-y-2.5">
              {checklistItems.map((item, idx) => (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    setChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                  }
                  className="w-full flex items-center gap-3 p-3.5 rounded-2xl border border-slate-200 text-left cursor-pointer"
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      checks[idx] ? 'bg-blue-600 text-white' : 'bg-slate-200 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-sm font-medium text-slate-800">{item}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm cursor-pointer"
            >
              Next →
            </button>
          </div>
        )}

        {/* Step 2: Photos */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">
              Condition Photos (Min 3)
            </h2>
            <p className="text-xs text-slate-500">
              {photoCount} / 3 photos captured
            </p>
            <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-300 rounded-2xl cursor-pointer hover:bg-slate-50">
              <Camera className="w-6 h-6 text-blue-600 mb-2" />
              <span className="text-sm font-semibold text-slate-700">
                Capture or Upload Photos
              </span>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                multiple
                onChange={(e) => setPhotoCount(Math.max(3, e.target.files?.length || 3))}
                className="hidden"
              />
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Notes & AI Comparison */}
        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">
              {isPostUse ? 'Return Comparison' : 'Condition Notes'}
            </h2>

            {isPostUse && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 text-xs font-bold text-center text-slate-600">
                  <span>Before</span>
                  <span>After</span>
                </div>
                <div className="relative h-44 rounded-2xl overflow-hidden border border-slate-200">
                  <img
                    src="https://images.unsplash.com/photo-1565439390118-323c37f9d4c4?auto=format&fit=crop&w=800&q=80"
                    alt="Before and After comparison"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-y-0 w-0.5 bg-white shadow"
                    style={{ left: `${sliderPos}%` }}
                  />
                </div>
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="w-full"
                />
                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-700">
                    <p className="font-bold text-slate-900">AI Summary</p>
                    <p>Possible minor wear near spindle (Confidence: 72%)</p>
                  </div>
                </div>
              </div>
            )}

            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full p-3 border border-slate-200 rounded-xl text-sm"
            />

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex-1 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Sign & Submit */}
        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Review &amp; Sign</h2>
            <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={signed}
                onChange={(e) => setSigned(e.target.checked)}
              />
              I certify the equipment condition is accurately recorded.
            </label>

            <div className="grid grid-cols-2 gap-3">
              {isPostUse && booking ? (
                <button
                  type="button"
                  onClick={() =>
                    reportIncident(
                      booking.id,
                      booking.resourceName,
                      'Minor wear reported during return'
                    )
                  }
                  className="py-2.5 bg-red-50 text-red-700 font-semibold text-sm rounded-xl cursor-pointer"
                >
                  Report Issue
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="py-2.5 border border-slate-200 rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Back
                </button>
              )}
              <button
                type="button"
                disabled={!signed}
                onClick={handleFinish}
                className="py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold text-sm rounded-xl cursor-pointer"
              >
                {isPostUse ? 'Confirm Return' : 'Submit Handoff'}
              </button>
            </div>
          </div>
        )}

        <div className="rounded-2xl overflow-hidden border border-slate-200">
          <img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
            alt="Lab equipment"
            className="w-full h-36 object-cover"
          />
        </div>
      </div>
    </div>
  );
}
