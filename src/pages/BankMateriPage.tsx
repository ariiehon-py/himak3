import { useRef, useState } from 'react';
import { ArrowUpRight, Books, MagnifyingGlass } from '@phosphor-icons/react';
import { BANK_MATERI } from '../data/seedData';
import { MotionCard, useGsapAnimations } from '../components/MotionPrimitives';

export function BankMateriPage() {
  const [query, setQuery] = useState('');
  const pageRef = useRef<HTMLDivElement>(null);

  useGsapAnimations(pageRef);

  const filtered = BANK_MATERI.filter(
    (b) =>
      !query.trim() ||
      b.year.includes(query) ||
      b.label.toLowerCase().includes(query.toLowerCase()) ||
      b.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div ref={pageRef} className="mx-auto max-w-[1100px] px-6 py-16">
      <div data-gsap="hero-item" className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-[12px] font-semibold uppercase" style={{ color: 'var(--brand-primary)' }}>
            [INTERNAL · KEILMUAN & PRESTASI] ARSIP AKADEMIK K3
          </p>
          <h1 className="mt-2 text-[38px] font-semibold text-[#0D0D0F] sm:text-[48px]">
            Bank Materi K3.
          </h1>
          <p className="mt-2 max-w-xl text-[15px] text-[#52525B]">
            Akses langsung folder resmi Google Drive modul perkuliahan, diktat praktikum lab, dan bank soal mahasiswa D-IV K3 UNAIR per angkatan.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <MagnifyingGlass
            size={16}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#A1A1AA]"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari tahun (2023–2026)..."
            className="h-11 w-full rounded-full border border-[#E4E4E7] bg-[#F5F5F5] pr-4 pl-10 text-[13px] focus:border-brand-primary focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {filtered.map((item, idx) => (
          <MotionCard key={item.year} delay={idx * 0.07} className="h-full">
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className={`group flex h-full flex-col justify-between rounded-[20px] p-7 transition-all ${
                idx === 0
                  ? 'bg-[#0E0E10] text-white hover:bg-[#161618]'
                  : 'border border-[#E4E4E7] bg-[#F5F5F5] text-[#0D0D0F] hover:bg-white hover:shadow-lg hover:shadow-black/[0.04]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase"
                    style={{ color: idx === 0 ? 'var(--brand-accent)' : 'var(--brand-primary)' }}
                  >
                    <Books size={16} />
                    ARSIP ANGKATAN {item.year}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
                <h2 className="mt-4 text-[26px] font-semibold">{item.label}</h2>
                <p
                  className={`mt-2 text-[13px] leading-relaxed ${
                    idx === 0 ? 'text-[#A1A1AA]' : 'text-[#52525B]'
                  }`}
                >
                  {item.description}
                </p>
              </div>
              <p
                className={`mt-6 text-[12px] font-semibold ${
                  idx === 0 ? 'text-white' : 'text-[#0D0D0F]'
                }`}
              >
                Buka Google Drive {item.year} ↗
              </p>
            </a>
          </MotionCard>
        ))}
      </div>
    </div>
  );
}
