'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useBenchStore } from '@/lib/store';

const CATEGORIES = ['All', 'CNC', 'Microscope', '3D Printer', 'Laser', 'Test Rig'] as const;

export default function ResourcesPage() {
  const resources = useBenchStore((s) => s.resources);
  const qualifications = useBenchStore((s) => s.qualifications);
  const currentUser = useBenchStore((s) => s.currentUser);

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCity, setSelectedCity] = useState<string>('Mumbai');
  const [onlyEligible, setOnlyEligible] = useState(false);

  const verifiedTitles = new Set(
    qualifications
      .filter((q) => q.userId === (currentUser?.id ?? 'user-tejas') && q.status === 'VERIFIED')
      .map((q) => q.title)
  );

  const getEligibility = (reqs: string[]) => {
    const missing = reqs.filter((r) => !verifiedTitles.has(r));
    return { eligible: missing.length === 0, missingCount: missing.length };
  };

  const filtered = resources.filter((res) => {
    if (selectedCategory !== 'All' && res.category !== selectedCategory) return false;
    if (selectedCity !== 'All' && res.city !== selectedCity) return false;
    if (
      query.trim() &&
      !res.name.toLowerCase().includes(query.toLowerCase()) &&
      !res.orgName.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    if (onlyEligible && !getEligibility(res.requiredQualifications).eligible) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Search + Category Pills */}
      <div className="space-y-4">
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search equipment..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700"
          >
            <option value="Mumbai">Mumbai</option>
            <option value="All">All Cities</option>
          </select>

          <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700">
            Available This Week
          </span>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer ml-1">
            <input
              type="checkbox"
              checked={onlyEligible}
              onChange={(e) => setOnlyEligible(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            Only show eligible
          </label>
        </div>
      </div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((res) => {
          const { eligible, missingCount } = getEligibility(res.requiredQualifications);
          return (
            <Link
              key={res.id}
              href={`/resources/${res.id}`}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
            >
              <div className="h-44 bg-slate-100 overflow-hidden">
                <img
                  src={res.imageUrl}
                  alt={res.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{res.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{res.orgName}</p>
                </div>

                <div>
                  {eligible ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Eligible
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Missing {missingCount}
                    </span>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-semibold text-slate-800">{res.nextSlot}</p>
                    <p className="text-blue-600 font-medium">Next free slot</p>
                  </div>
                  <span className="font-bold text-slate-900">{res.rateLabel}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
