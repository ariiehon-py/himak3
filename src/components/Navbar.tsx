import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CaretDown, List, X } from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';

export function Navbar() {
  const { branding } = useApp();
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState<'internal' | 'eksternal' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const closeAllMenus = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const isInternal = pathname.startsWith('/internal');
  const isEksternal = pathname.startsWith('/eksternal') || pathname === '/cek-status';

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 border-b border-[#E4E4E7] bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 lg:px-12">
        <Link to="/" className="flex items-center gap-2.5">
          <img
            src="/logos/Hima.png"
            alt="Logo HIMA K3 UNAIR"
            className="h-7 w-7 object-contain"
          />
          <span className="text-[16px] font-semibold tracking-[-0.04em] text-[#0D0D0F]">
            HIMA K3
          </span>
          <span className="hidden text-[12px] text-[#52525B] sm:inline">
            / {branding.shortCabinet}
          </span>
        </Link>

        {/* Strict 4-Item Desktop Navbar */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-9 md:flex">
          <Link
            to="/"
            onClick={closeAllMenus}
            className={`text-[14px] font-semibold transition-colors ${
              pathname === '/' ? 'text-[#0D0D0F]' : 'text-[#52525B] hover:text-[#0D0D0F]'
            }`}
          >
            Beranda
          </Link>

          <Link
            to="/proker"
            onClick={closeAllMenus}
            className={`text-[14px] font-semibold transition-colors ${
              pathname === '/proker' ? 'text-[#0D0D0F]' : 'text-[#52525B] hover:text-[#0D0D0F]'
            }`}
          >
            Proker
          </Link>

          <div className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={openMenu === 'internal'}
              onClick={() => setOpenMenu(openMenu === 'internal' ? null : 'internal')}
              className={`inline-flex cursor-pointer items-center gap-1 text-[14px] font-semibold transition-colors ${
                isInternal ? 'text-[#0D0D0F]' : 'text-[#52525B] hover:text-[#0D0D0F]'
              }`}
            >
              <span>Internal</span>
              <CaretDown
                size={13}
                weight="bold"
                className={`transition-transform ${openMenu === 'internal' ? 'rotate-180' : ''}`}
              />
            </button>

            {openMenu === 'internal' && (
              <div
                role="menu"
                className="absolute right-0 mt-3 w-72 rounded-2xl border border-[#E4E4E7] bg-white p-2 shadow-xl shadow-black/[0.06]"
              >
                <Link
                  role="menuitem"
                  to="/internal/pengaduan"
                  onClick={closeAllMenus}
                  className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F5F5F5]"
                >
                  <p className="text-[13px] font-semibold text-[#0D0D0F]">
                    Pengaduan & Aspirasi
                  </p>
                  <p className="text-[11px] text-[#52525B]">
                    Kanal resmi JARAS (Hublu) & KASTRAT (DPH)
                  </p>
                </Link>
                <Link
                  role="menuitem"
                  to="/internal/req-desain"
                  onClick={closeAllMenus}
                  className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F5F5F5]"
                >
                  <p className="text-[13px] font-semibold text-[#0D0D0F]">
                    Request Desain Medinfo
                  </p>
                  <p className="text-[11px] text-[#52525B]">
                    Pengajuan poster, feeds & video (min. H-7)
                  </p>
                </Link>
                <Link
                  role="menuitem"
                  to="/internal/bank-materi"
                  onClick={closeAllMenus}
                  className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F5F5F5]"
                >
                  <p className="text-[13px] font-semibold text-[#0D0D0F]">Bank Materi K3</p>
                  <p className="text-[11px] text-[#52525B]">
                    Arsip Drive modul & soal 2023–2026
                  </p>
                </Link>
                <Link
                  role="menuitem"
                  to="/internal/oprec"
                  onClick={closeAllMenus}
                  className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F5F5F5]"
                >
                  <p className="text-[13px] font-semibold text-[#0D0D0F]">Portal Oprec</p>
                  <p className="text-[11px] text-[#52525B]">
                    Pendaftaran pengurus HIMA K3 UNAIR
                  </p>
                </Link>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={openMenu === 'eksternal'}
              onClick={() => setOpenMenu(openMenu === 'eksternal' ? null : 'eksternal')}
              className={`inline-flex cursor-pointer items-center gap-1 text-[14px] font-semibold transition-colors ${
                isEksternal ? 'text-[#0D0D0F]' : 'text-[#52525B] hover:text-[#0D0D0F]'
              }`}
            >
              <span>Eksternal</span>
              <CaretDown
                size={13}
                weight="bold"
                className={`transition-transform ${openMenu === 'eksternal' ? 'rotate-180' : ''}`}
              />
            </button>

            {openMenu === 'eksternal' && (
              <div
                role="menu"
                className="absolute right-0 mt-3 w-72 rounded-2xl border border-[#E4E4E7] bg-white p-2 shadow-xl shadow-black/[0.06]"
              >
                <Link
                  role="menuitem"
                  to="/eksternal/medpart"
                  onClick={closeAllMenus}
                  className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F5F5F5]"
                >
                  <p className="text-[13px] font-semibold text-[#0D0D0F]">
                    Pengajuan Media Partner
                  </p>
                  <p className="text-[11px] text-[#52525B]">
                    Kerja sama publikasi event bersama HIMA K3
                  </p>
                </Link>
                <Link
                  role="menuitem"
                  to="/eksternal/stuban"
                  onClick={closeAllMenus}
                  className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F5F5F5]"
                >
                  <p className="text-[13px] font-semibold text-[#0D0D0F]">
                    Pengajuan Studi Banding
                  </p>
                  <p className="text-[11px] text-[#52525B]">
                    Work Relation Program (WRP) Hublu
                  </p>
                </Link>
                <Link
                  role="menuitem"
                  to="/cek-status"
                  onClick={closeAllMenus}
                  className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F5F5F5]"
                >
                  <p className="text-[13px] font-semibold text-[#0D0D0F]">Cek Status Tiket</p>
                  <p className="text-[11px] text-[#52525B]">
                    Lacak progres pengajuan layanan Anda
                  </p>
                </Link>
              </div>
            )}
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E7] text-[#0D0D0F] md:hidden"
          aria-label="Menu"
        >
          {mobileOpen ? <X size={18} /> : <List size={18} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E4E4E7] bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-2 text-[14px] font-medium">
            <Link to="/" onClick={closeAllMenus} className="py-2 text-[#0D0D0F]">Beranda</Link>
            <Link to="/proker" onClick={closeAllMenus} className="py-2 text-[#0D0D0F]">Proker</Link>
            <p className="pt-2 text-[11px] font-semibold uppercase text-[#52525B]">Internal</p>
            <Link to="/internal/pengaduan" onClick={closeAllMenus} className="py-2 text-[#52525B]">Pengaduan & Aspirasi (Jaras & Kastrat)</Link>
            <Link to="/internal/req-desain" onClick={closeAllMenus} className="py-2 text-[#52525B]">Request Desain Medinfo</Link>
            <Link to="/internal/bank-materi" onClick={closeAllMenus} className="py-2 text-[#52525B]">Bank Materi K3</Link>
            <Link to="/internal/oprec" onClick={closeAllMenus} className="py-2 text-[#52525B]">Portal Oprec</Link>
            <p className="pt-2 text-[11px] font-semibold uppercase text-[#52525B]">Eksternal</p>
            <Link to="/eksternal/medpart" onClick={closeAllMenus} className="py-2 text-[#52525B]">Pengajuan Media Partner</Link>
            <Link to="/eksternal/stuban" onClick={closeAllMenus} className="py-2 text-[#52525B]">Pengajuan Studi Banding</Link>
            <Link to="/cek-status" onClick={closeAllMenus} className="py-2 text-[#52525B]">Cek Status Tiket</Link>
          </div>
        </div>
      )}
    </header>
  );
}
