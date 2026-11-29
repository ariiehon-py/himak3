import { useEffect, useState } from 'react';
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  Article,
  Files,
  List,
  MagicWand,
  Palette,
  SignOut,
  SquaresFour,
  Tray,
  UsersThree,
  X,
} from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';

export function AdminLayout() {
  const { currentAdmin, logoutAdmin, tickets } = useApp();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!currentAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  const activeTickets = tickets.filter((t) => t.status !== 'Selesai' && t.status !== 'Ditolak').length;

  const navMain = [
    { to: '/admin/dashboard', label: 'Dashboard Overview', icon: SquaresFour },
    { to: '/admin/layanan', label: 'Manajemen Layanan', icon: Tray, badge: activeTickets },
    { to: '/admin/konten', label: 'Manajemen Konten', icon: Files },
    { to: '/admin/branding', label: 'Branding & Tema', icon: Palette },
    { to: '/admin/oprec', label: 'Oprec & Users RBAC', icon: UsersThree },
  ];

  const navStudio = [
    { to: '/admin/studio/medpart', label: 'Auto-Design Medpart', icon: MagicWand },
    { to: '/admin/konten/berita/baru', label: 'Editor Berita & Artikel', icon: Article },
  ];

  const renderSidebarContent = (onNavigate?: () => void) => (
    <>
      <div>
        <div className="flex items-center justify-between px-2">
          <Link to="/" onClick={onNavigate} className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-primary" />
            <span className="text-[15px] font-semibold text-[#0D0D0F]">HIMA K3 Admin</span>
          </Link>
          {onNavigate && (
            <button
              type="button"
              onClick={onNavigate}
              aria-label="Tutup menu navigasi admin"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#0D0D0F]"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <nav aria-label="Navigasi utama admin" className="mt-7 space-y-1">
          {navMain.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onNavigate}
                className={`flex min-h-[42px] items-center justify-between rounded-[10px] px-3 py-2.5 text-[13px] font-medium transition-colors ${
                  active
                    ? 'bg-[#0E0E10] text-white'
                    : 'text-[#52525B] hover:bg-white hover:text-[#0D0D0F]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon size={16} />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`text-[11px] font-semibold ${
                      active ? 'text-brand-accent' : 'text-brand-primary'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <p className="mt-7 px-3 text-[11px] font-semibold uppercase text-[#52525B]">
          AUTO-DESIGN & PUBLISHING
        </p>
        <nav aria-label="Navigasi studio admin" className="mt-2 space-y-1">
          {navStudio.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onNavigate}
                className={`flex min-h-[42px] items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-[13px] font-medium transition-colors ${
                  active
                    ? 'bg-[#0E0E10] text-white'
                    : 'text-[#52525B] hover:bg-white hover:text-[#0D0D0F]'
                }`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          to="/"
          onClick={onNavigate}
          className="mt-6 flex min-h-[40px] items-center justify-between rounded-[10px] border border-[#E4E4E7] bg-white px-3 py-2 text-[12px] font-medium text-[#52525B] hover:text-[#0D0D0F]"
        >
          <span>Lihat Web Publik</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-xl border border-[#E4E4E7] bg-white px-3.5 py-3">
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-[#0D0D0F]">
            {currentAdmin.name}
          </p>
          <p className="truncate text-[11px] uppercase text-[#52525B]">
            {currentAdmin.role} · {currentAdmin.dept}
          </p>
        </div>
        <button
          type="button"
          onClick={logoutAdmin}
          title="Keluar"
          aria-label="Keluar dari Portal Admin"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#52525B] hover:bg-[#F5F5F5] hover:text-[#0D0D0F]"
        >
          <SignOut size={16} />
        </button>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0D0D0F] lg:flex-row">
      {/* Mobile / Tablet Top Bar (< 1024px) */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E4E4E7] bg-white/95 px-4 backdrop-blur-md lg:hidden">
        <Link to="/admin/dashboard" className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-primary" />
          <span className="text-[15px] font-semibold text-[#0D0D0F]">HIMA K3 Admin</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Buka menu navigasi admin"
          aria-expanded={mobileOpen}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#0D0D0F]"
        >
          <List size={20} />
        </button>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Menu Admin">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-[280px] max-w-[85vw] flex-col justify-between overflow-y-auto border-r border-[#E4E4E7] bg-[#F5F5F5] p-5">
            {renderSidebarContent(() => setMobileOpen(false))}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden w-[256px] shrink-0 flex-col justify-between border-r border-[#E4E4E7] bg-[#F5F5F5] p-5 lg:flex">
        {renderSidebarContent()}
      </aside>

      <main className="flex-1 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}
