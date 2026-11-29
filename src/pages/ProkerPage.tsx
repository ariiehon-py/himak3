import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { MagnifyingGlass } from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';
import { DEPARTMENTS } from '../data/seedData';
import { CARD_SPRING, MotionCard, useGsapAnimations } from '../components/MotionPrimitives';
import type { DepartmentKey } from '../types';

const UPCOMING_AGENDA = [
  {
    idx: '[01]',
    date: '05 Des 2026',
    title: 'Seminar Nasional K3 2026',
    meta: 'Ilpres · Auditorium Fakultas Vokasi',
    status: 'Pendaftaran dibuka',
    highlight: true,
  },
  {
    idx: '[02]',
    date: '12 Des 2026',
    title: 'K3 Running Fest 2026',
    meta: 'Seniora · Kampus C UNAIR',
    status: 'Segera hadir',
    highlight: false,
  },
  {
    idx: '[03]',
    date: '19 Des 2026',
    title: 'Monev Triwulan III Kabinet Adyanala',
    meta: 'BPH · Ruang Sidang Prodi K3',
    status: 'Internal pengurus',
    highlight: false,
  },
  {
    idx: '[04]',
    date: '10 Jan 2027',
    title: 'Closing Party & Apresiasi Fungsionaris',
    meta: 'BPH · Surabaya',
    status: 'Mendatang',
    highlight: false,
  },
];

export function ProkerPage() {
  const { prokers, branding } = useApp();
  const [activeDept, setActiveDept] = useState<'Semua' | DepartmentKey>('Semua');
  const [query, setQuery] = useState('');
  const pageRef = useRef<HTMLDivElement>(null);

  useGsapAnimations(pageRef);

  const filtered = prokers.filter((p) => {
    const matchDept = activeDept === 'Semua' || p.dept === activeDept;
    const matchQuery =
      !query.trim() ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase());
    return matchDept && matchQuery;
  });

  return (
    <div ref={pageRef} className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12">
      <div data-gsap="hero-item" className="max-w-2xl">
        <p className="text-[12px] font-medium uppercase text-[#52525B]">
          [01] AGENDA & PROGRAM KERJA · {branding.cabinetName.toUpperCase()}
        </p>
        <h1 className="mt-2 text-[40px] leading-tight font-medium text-[#0D0D0F] sm:text-[52px]">
          Program Kerja & Kalender.
        </h1>
        <p className="mt-3 text-[15px] text-[#52525B]">
          Seluruh rangkaian agenda keilmuan, pengabdian masyarakat, kaderisasi, dan pengembangan minat bakat dari 7 departemen serta BPH HIMA K3 UNAIR.
        </p>
      </div>

      {/* Dark Upcoming Calendar Card (Matches FigCraft 02C) */}
      <div data-gsap="reveal" className="mt-10 rounded-[24px] bg-[#0E0E10] p-7 text-white lg:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#27272A] pb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase" style={{ color: 'var(--brand-accent)' }}>
              KALENDER TERDEKAT · DES 2026 — JAN 2027
            </p>
            <h2 className="mt-1.5 text-[28px] font-medium text-white">Agenda Mendatang</h2>
          </div>
          <p className="text-[11px] font-medium uppercase text-[#71717A]">
            04 AGENDA TERJADWAL
          </p>
        </div>

        <div data-gsap="stagger" className="divide-y divide-[#27272A]">
          {UPCOMING_AGENDA.map((item) => (
            <div
              key={item.idx}
              className="grid items-center gap-3 py-4 sm:grid-cols-12"
            >
              <div className="flex items-center gap-4 sm:col-span-2">
                <span
                  className="text-[12px] font-medium"
                  style={{ color: item.highlight ? 'var(--brand-accent)' : '#71717A' }}
                >
                  {item.idx}
                </span>
                <span className="text-[12px] text-[#A1A1AA]">{item.date}</span>
              </div>
              <p className="text-[15px] font-medium text-white sm:col-span-4">{item.title}</p>
              <p className="text-[12px] text-[#71717A] sm:col-span-4">{item.meta}</p>
              <div className="sm:col-span-2 sm:text-right">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#161618] px-3 py-1 text-[11px] text-[#D4D4D8]">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: item.highlight ? 'var(--brand-accent)' : '#71717A' }}
                  />
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveDept('Semua')}
            className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
              activeDept === 'Semua'
                ? 'text-white'
                : 'border border-[#E4E4E7] bg-white text-[#52525B] hover:bg-[#F5F5F5]'
            }`}
          >
            {activeDept === 'Semua' && (
              <motion.span
                layoutId="proker-dept-pill"
                transition={CARD_SPRING}
                className="absolute inset-0 rounded-full bg-[#0D0D0F]"
              />
            )}
            <span className="relative z-10">Semua</span>
          </button>
          {DEPARTMENTS.map((d) => (
            <button
              key={d.key}
              type="button"
              onClick={() => setActiveDept(d.key)}
              className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                activeDept === d.key
                  ? 'text-white'
                  : 'border border-[#E4E4E7] bg-white text-[#52525B] hover:bg-[#F5F5F5]'
              }`}
            >
              {activeDept === d.key && (
                <motion.span
                  layoutId="proker-dept-pill"
                  transition={CARD_SPRING}
                  className="absolute inset-0 rounded-full bg-[#0D0D0F]"
                />
              )}
              <span className="relative z-10">{d.shortName}</span>
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="proker-search" className="sr-only">
            Cari nama program kerja
          </label>
          <MagnifyingGlass
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#52525B]"
          />
          <input
            id="proker-search"
            name="prokerSearch"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama proker..."
            className="h-10 w-full rounded-full border border-[#E4E4E7] bg-[#F5F5F5] pr-4 pl-10 text-[13px] text-[#0D0D0F] focus:border-brand-primary focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => (
          <MotionCard
            key={item.id}
            delay={Math.min(idx * 0.04, 0.28)}
            className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-white p-6 transition-colors hover:border-[#D4D4D8] hover:bg-[#F5F5F5]/60 hover:shadow-lg hover:shadow-black/[0.04]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#F5F5F5] px-3 py-1 text-[11px] font-semibold text-[#0D0D0F]">
                  {item.dept}
                </span>
                <span
                  className={`text-[11px] font-semibold ${
                    item.status === 'Selesai'
                      ? 'text-[#52525B]'
                      : item.status === 'Berjalan'
                        ? 'text-brand-primary'
                        : 'text-[#0D0D0F]'
                  }`}
                >
                  ● {item.status}
                </span>
              </div>
              <h3 className="mt-4 text-[19px] font-semibold text-[#0D0D0F]">{item.name}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#52525B]">
                {item.description}
              </p>
            </div>
            <p className="mt-6 border-t border-[#E4E4E7] pt-4 text-[12px] font-medium text-[#71717A]">
              Jadwal: {item.timeline}
            </p>
          </MotionCard>
        ))}
      </div>
    </div>
  );
}
