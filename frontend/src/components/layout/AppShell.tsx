'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Cpu,
  CalendarCheck,
  Award,
  Bell,
  UserCog,
  ShieldCheck,
  Lock,
  LogOut,
  Search,
  FlaskConical,
} from 'lucide-react';
import { useBenchStore } from '@/lib/store';
import { ToastContainer } from '@/components/ui/ToastContainer';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const currentUser = useBenchStore((s) => s.currentUser);
  const notifications = useBenchStore((s) => s.notifications);
  const logout = useBenchStore((s) => s.logout);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const primaryNav = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Resources', href: '/resources', icon: Cpu },
    { label: 'My Bookings', href: '/bookings', icon: CalendarCheck },
    { label: 'Qualifications', href: '/qualifications', icon: Award },
    { label: 'Notifications', href: '/notifications', icon: Bell, badge: unreadCount },
  ];

  const roleNav = [
    { label: 'Owner', href: '/owner', icon: UserCog },
    { label: 'Verifier', href: '/verifier/queue', icon: ShieldCheck },
    { label: 'Admin', href: '/admin', icon: Lock },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row text-slate-900">
      <ToastContainer />

      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 shrink-0 flex flex-col justify-between">
        <div>
          <div className="h-16 px-5 flex items-center gap-2.5 border-b border-slate-100">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-xs">
                <FlaskConical className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg tracking-tight text-slate-900">
                BenchShare
              </span>
            </Link>
          </div>

          <nav className="p-3 space-y-1">
            {primaryNav.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${active ? 'text-blue-600' : 'text-slate-400'}`} />
                    {item.label}
                  </span>
                  {item.badge ? (
                    <span className="px-1.5 py-0.5 text-[11px] font-semibold bg-blue-600 text-white rounded-full">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}

            <div className="pt-3 mt-3 border-t border-slate-100 space-y-1">
              {roleNav.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-blue-600' : 'text-slate-400'}`} />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold shrink-0">
              {currentUser?.avatarInitials ?? 'T'}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-900 truncate">
                {currentUser?.name ?? 'Tejas Kute'}
              </p>
              <p className="text-[11px] text-slate-500 truncate">
                {currentUser?.role ?? 'MEMBER'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              router.push('/login');
            }}
            title="Sign out"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between gap-4 shrink-0">
          <div className="relative max-w-md w-full hidden sm:block">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search equipment..."
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  router.push('/resources');
                }
              }}
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <Link
              href="/notifications"
              className="relative p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
              )}
            </Link>
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">
              {currentUser?.avatarInitials ?? 'T'}
            </div>
          </div>
        </header>

        <main className="flex-1 p-5 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
