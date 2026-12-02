'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FlaskConical, Eye, EyeOff } from 'lucide-react';
import { useBenchStore } from '@/lib/store';
import { ToastContainer } from '@/components/ui/ToastContainer';

export default function LoginPage() {
  const router = useRouter();
  const login = useBenchStore((s) => s.login);
  const register = useBenchStore((s) => s.register);
  const quickDemoLogin = useBenchStore((s) => s.quickDemoLogin);
  const showToast = useBenchStore((s) => s.showToast);

  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('tejas@benchshare.io');
  const [password, setPassword] = useState('Password@123');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === 'login') {
      const res = login(email, password);
      if (!res.success) {
        showToast(res.message, 'error');
        return;
      }
      router.push('/dashboard');
    } else {
      if (!name.trim() || !email.trim() || password.length < 6) {
        showToast('Please enter name, valid email, and 6+ char password', 'error');
        return;
      }
      const res = register(name, email, password);
      if (!res.success) {
        showToast(res.message, 'error');
        return;
      }
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <ToastContainer />
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-slate-200">
        {/* Left Branding Panel */}
        <div className="bg-slate-900 text-white p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <FlaskConical className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg">BenchShare</span>
            </div>

            <div className="space-y-3 pt-4">
              <h1 className="text-3xl font-extrabold leading-tight">
                Share. Access.
                <br />
                Innovate.
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                Turning idle resources into opportunities.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl overflow-hidden border border-slate-700/60">
            <img
              src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
              alt="Engineering laboratory"
              className="w-full h-44 object-cover opacity-80"
            />
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-8 flex flex-col justify-center">
          <div className="flex border-b border-slate-200 mb-6">
            <button
              type="button"
              onClick={() => setTab('login')}
              className={`flex-1 pb-3 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                tab === 'login'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setTab('register')}
              className={`flex-1 pb-3 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                tab === 'register'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tejas Kute"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 pr-10 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {tab === 'login' && (
                <div className="text-right mt-1.5">
                  <button
                    type="button"
                    onClick={() => showToast('Password reset link sent to your email', 'info')}
                    className="text-xs text-blue-600 hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-xs cursor-pointer"
            >
              {tab === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
            <div className="flex-1 h-px bg-slate-200" />
            <span>or continue with</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                quickDemoLogin('MEMBER');
                router.push('/dashboard');
              }}
              className="py-2.5 px-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="font-bold text-blue-600">G</span> Google
            </button>
            <button
              type="button"
              onClick={() => {
                quickDemoLogin('OWNER');
                router.push('/dashboard');
              }}
              className="py-2.5 px-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="font-bold text-slate-900">⌘</span> GitHub
            </button>
          </div>

          <p className="text-center text-xs text-slate-500 mt-6">
            {tab === 'login' ? (
              <>
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => setTab('register')}
                  className="text-blue-600 font-semibold hover:underline cursor-pointer"
                >
                  Register
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setTab('login')}
                  className="text-blue-600 font-semibold hover:underline cursor-pointer"
                >
                  Login
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
