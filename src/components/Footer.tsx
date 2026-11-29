import { Link } from 'react-router-dom';
import { ArrowUpRight } from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';

export function Footer() {
  const { branding } = useApp();

  return (
    <footer className="mx-auto max-w-[1440px] px-4 pb-8 pt-12 lg:px-8">
      <div className="rounded-[24px] bg-[#0E0E10] px-8 py-12 text-[#FAFAFA] lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#27272A] pb-10">
          <h3 className="wordmark-tight text-[56px] leading-none font-medium text-white sm:text-[72px]">
            HIMA K3
          </h3>
          <p className="text-[11px] font-medium uppercase tracking-wide text-[#A1A1AA]">
            2026 {branding.cabinetName.toUpperCase()} · UNAIR
          </p>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="mailto:medinfo@himak3unair.id"
              className="text-[20px] font-medium text-white hover:underline sm:text-[22px]"
            >
              medinfo@himak3unair.id
            </a>
            <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-[#A1A1AA]">
              Fakultas Vokasi, Kampus B Universitas Airlangga, Surabaya, Indonesia.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="text-[11px] font-semibold uppercase text-[#A1A1AA]">Navigasi</p>
              <ul className="mt-3 space-y-1 text-[13px] text-[#E4E4E7]">
                <li><Link to="/" className="inline-block py-1.5 hover:text-white">Beranda</Link></li>
                <li><Link to="/proker" className="inline-block py-1.5 hover:text-white">Program Kerja</Link></li>
                <li><a href="/#galeri" className="inline-block py-1.5 hover:text-white">Berita & Galeri</a></li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase text-[#A1A1AA]">Layanan</p>
              <ul className="mt-3 space-y-1 text-[13px] text-[#E4E4E7]">
                <li>
                  <Link to="/internal/pengaduan" className="inline-block py-1.5 hover:text-white">
                    Internal (Pengaduan, Desain, Materi)
                  </Link>
                </li>
                <li>
                  <Link to="/eksternal/medpart" className="inline-block py-1.5 hover:text-white">
                    Eksternal (Medpart & Stuban)
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cek-status"
                    className="inline-flex items-center gap-1 py-1.5 font-medium text-brand-accent hover:underline"
                  >
                    <span>Cek Status Tiket</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase text-[#A1A1AA]">Pengurus & Sosial</p>
              <ul className="mt-3 space-y-1 text-[13px] text-[#E4E4E7]">
                <li>
                  <a
                    href="https://instagram.com/himak3unair"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block py-1.5 hover:text-white"
                  >
                    Instagram @himak3unair
                  </a>
                </li>
                <li><Link to="/internal/oprec" className="inline-block py-1.5 hover:text-white">Portal Oprec Kabinet</Link></li>
                <li>
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1 py-1.5 text-[#A1A1AA] hover:text-white"
                  >
                    <span>Portal Admin Pengurus</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
