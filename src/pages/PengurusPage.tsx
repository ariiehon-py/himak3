import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MagnifyingGlass } from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';
import { DEPARTMENTS } from '../data/seedData';
import { CARD_SPRING, MotionCard, useGsapAnimations } from '../components/MotionPrimitives';
import type { DepartmentKey } from '../types';

export function PengurusPage() {
  const { pengurus, branding } = useApp();
  const [activeDept, setActiveDept] = useState<'Semua' | DepartmentKey>('Semua');
  const [query, setQuery] = useState('');
  const pageRef = useRef<HTMLDivElement>(null);

  useGsapAnimations(pageRef);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredDepts = DEPARTMENTS.filter(
    (d) => activeDept === 'Semua' || d.key === activeDept
  );

  const visibleCount = pengurus.filter((p) => {
    const matchDept = activeDept === 'Semua' || p.dept === activeDept;
    const matchQuery =
      !normalizedQuery ||
      p.name.toLowerCase().includes(normalizedQuery) ||
      p.role.toLowerCase().includes(normalizedQuery) ||
      p.dept.toLowerCase().includes(normalizedQuery);
    return matchDept && matchQuery;
  }).length;

  return (
    <div ref={pageRef} className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#52525B] hover:text-[#0D0D0F]"
      >
        <ArrowLeft size={14} />
        <span>Kembali ke Beranda</span>
      </Link>

      <div data-gsap="hero-item" className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-[12px] font-medium uppercase text-[#52525B]">
            [DIREKTORI PENGURUS] {branding.cabinetName.toUpperCase()} · {pengurus.length} PENGURUS AKTIF
          </p>
          <h1 className="mt-2 text-[40px] leading-tight font-medium text-[#0D0D0F] sm:text-[52px]">
            Direktori Pengurus HIMA K3.
          </h1>
          <p className="mt-3 text-[15px] text-[#52525B]">
            Seluruh jajaran Badan Pengurus Harian, 7 Departemen, dan Dewan Pengawas Himpunan periode {branding.period}.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <label htmlFor="pengurus-search" className="sr-only">
            Cari nama atau jabatan pengurus
          </label>
          <MagnifyingGlass
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#52525B]"
          />
          <input
            id="pengurus-search"
            name="pengurusSearch"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama atau jabatan..."
            className="h-11 w-full rounded-full border border-[#E4E4E7] bg-[#F5F5F5] pr-4 pl-10 text-[13px] text-[#0D0D0F] focus:border-brand-primary focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Department Filter Pills */}
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveDept('Semua')}
          className={`relative min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors sm:min-h-[36px] ${
            activeDept === 'Semua'
              ? 'text-white'
              : 'border border-[#E4E4E7] bg-white text-[#52525B] hover:bg-[#F5F5F5]'
          }`}
        >
          {activeDept === 'Semua' && (
            <motion.span
              layoutId="pengurus-dept-pill"
              transition={CARD_SPRING}
              className="absolute inset-0 rounded-full bg-[#0D0D0F]"
            />
          )}
          <span className="relative z-10">Semua ({pengurus.length})</span>
        </button>
        {DEPARTMENTS.map((d) => {
          const count = pengurus.filter((p) => p.dept === d.key).length;
          return (
            <button
              key={d.key}
              type="button"
              onClick={() => setActiveDept(d.key)}
              className={`relative min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors sm:min-h-[36px] ${
                activeDept === d.key
                  ? 'text-white'
                  : 'border border-[#E4E4E7] bg-white text-[#52525B] hover:bg-[#F5F5F5]'
              }`}
            >
              {activeDept === d.key && (
                <motion.span
                  layoutId="pengurus-dept-pill"
                  transition={CARD_SPRING}
                  className="absolute inset-0 rounded-full bg-[#0D0D0F]"
                />
              )}
              <span className="relative z-10">
                {d.shortName} ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Grouped Directory */}
      <div className="mt-12 space-y-12">
        {visibleCount === 0 ? (
          <div className="rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-12 text-center">
            <p className="text-[15px] font-semibold text-[#0D0D0F]">
              Pengurus tidak ditemukan untuk “{query}”.
            </p>
            <p className="mt-1 text-[13px] text-[#52525B]">
              Coba kata kunci nama, jabatan, atau pilih departemen lain.
            </p>
          </div>
        ) : (
          filteredDepts.map((dept) => {
            const members = pengurus.filter((p) => {
              if (p.dept !== dept.key) return false;
              if (!normalizedQuery) return true;
              return (
                p.name.toLowerCase().includes(normalizedQuery) ||
                p.role.toLowerCase().includes(normalizedQuery) ||
                p.dept.toLowerCase().includes(normalizedQuery)
              );
            });

            if (members.length === 0) return null;

            return (
              <section key={dept.key} className="border-t border-[#E4E4E7] pt-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={dept.logo}
                      alt={dept.title}
                      loading="lazy"
                      decoding="async"
                      className="h-11 w-11 rounded-xl border border-[#E4E4E7] bg-[#F5F5F5] object-contain p-1.5"
                    />
                    <div>
                      <p className="text-[11px] font-semibold uppercase text-brand-primary">
                        {dept.index} · {members.length} PENGURUS
                      </p>
                      <h2 className="text-[22px] font-medium text-[#0D0D0F] sm:text-[26px]">
                        {dept.title}
                      </h2>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {dept.prokers.map((pk) => (
                      <span
                        key={pk}
                        className="rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-3 py-1 text-[11px] font-medium text-[#52525B]"
                      >
                        {pk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {members.map((m, idx) => (
                    <MotionCard
                      key={m.id}
                      delay={Math.min(idx * 0.025, 0.22)}
                      hoverLift={-3}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-4 transition-colors hover:border-[#D4D4D8] hover:bg-white hover:shadow-md hover:shadow-black/[0.03]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0E0E10] text-[12px] font-semibold text-white">
                        {m.name
                          .split(' ')
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join('')}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-semibold text-[#0D0D0F]">
                          {m.name}
                        </p>
                        <p className="truncate text-[12px] text-[#52525B]">{m.role}</p>
                      </div>
                    </MotionCard>
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
