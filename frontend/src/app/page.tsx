import Link from 'next/link';
import {
  FlaskConical,
  ShieldCheck,
  Scale,
  Camera,
  Link2,
} from 'lucide-react';

export default function LandingPage() {
  const features = [
    {
      title: 'Verified Qualifications',
      icon: ShieldCheck,
    },
    {
      title: 'Fair-Use Policies',
      icon: Scale,
    },
    {
      title: 'Condition Handoffs with Photos',
      icon: Camera,
    },
    {
      title: 'Tamper-Evident Audit Trail',
      icon: Link2,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <FlaskConical className="w-4 h-4" />
            </div>
            <span className="font-bold text-lg tracking-tight">BenchShare</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#top" className="hover:text-slate-900">
              Home
            </a>
            <a href="#features" className="hover:text-slate-900">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-slate-900">
              About
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
            >
              Login
            </Link>
            <Link
              href="/dashboard"
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors shadow-xs"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="max-w-6xl mx-auto px-6 pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Unlock idle lab equipment.
              <span className="block text-blue-600 mt-1">
                Book safely. Prove everything.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              A trusted platform to share and access high-value equipment with
              verified qualifications and audit trail.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/resources"
                className="px-5 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
              >
                Browse Equipment
              </Link>
              <Link
                href="/owner"
                className="px-5 py-3 text-sm font-semibold text-blue-700 bg-white border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors"
              >
                List Your Equipment
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-slate-100 border border-slate-200 p-4 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=80"
                alt="Laboratory microscope"
                className="w-full h-72 object-cover rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* 4 Feature Cards */}
        <div
          id="features"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12"
        >
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col items-center text-center gap-3 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-sm font-semibold text-slate-800">{f.title}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-center text-slate-900 mb-8">
          How It Works
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { num: '1', title: 'Get Verified' },
            { num: '2', title: 'Hand Off' },
            { num: '3', title: 'Audit' },
          ].map((step) => (
            <div
              key={step.num}
              className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col items-center gap-2 text-center"
            >
              <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                {step.num}
              </span>
              <span className="text-sm font-semibold text-slate-800">
                {step.title}
              </span>
            </div>
          ))}
        </div>

        {/* Metrics Bar */}
        <div className="mt-8 bg-blue-50/70 border border-blue-100 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-3xl font-extrabold text-slate-900">70%</p>
            <p className="text-xs text-slate-600 mt-1">Idle Time Recovered</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-slate-900">0</p>
            <p className="text-xs text-slate-600 mt-1">Double Bookings</p>
          </div>
          <div>
            <p className="text-3xl font-extrabold text-slate-900">100%</p>
            <p className="text-xs text-slate-600 mt-1">Transparency</p>
          </div>
        </div>
      </section>
    </div>
  );
}
