import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, CalendarBlank, MagnifyingGlass } from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';
import { CARD_SPRING, MotionCard, useGsapAnimations } from '../components/MotionPrimitives';
import type { NewsArticle } from '../types';

const CATEGORIES: ('Semua' | NewsArticle['category'])[] = [
  'Semua',
  'Kegiatan',
  'Keilmuan',
  'Prestasi',
  'Pengumuman',
];

export function BeritaPage() {
  const { news, branding } = useApp();
  const [activeCategory, setActiveCategory] = useState<'Semua' | NewsArticle['category']>('Semua');
  const [query, setQuery] = useState('');
  const pageRef = useRef<HTMLDivElement>(null);

  useGsapAnimations(pageRef);

  const published = news.filter((n) => n.status === 'Terbit Publik');
  const normalized = query.trim().toLowerCase();

  const filtered = published.filter((article) => {
    const matchCategory = activeCategory === 'Semua' || article.category === activeCategory;
    const matchQuery =
      !normalized ||
      article.title.toLowerCase().includes(normalized) ||
      article.excerpt.toLowerCase().includes(normalized) ||
      article.department.toLowerCase().includes(normalized);
    return matchCategory && matchQuery;
  });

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
            [PUBLIKASI RESMI] {branding.cabinetName.toUpperCase()}
          </p>
          <h1 className="mt-2 text-[40px] leading-tight font-medium text-[#0D0D0F] sm:text-[52px]">
            Berita & Publikasi K3.
          </h1>
          <p className="mt-3 text-[15px] text-[#52525B]">
            Liputan kegiatan, informasi keilmuan K3, capaian prestasi mahasiswa, dan pengumuman resmi HIMA D-IV K3 UNAIR.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <label htmlFor="berita-search" className="sr-only">
            Cari berita atau publikasi
          </label>
          <MagnifyingGlass
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#52525B]"
          />
          <input
            id="berita-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul atau departemen..."
            className="h-11 w-full rounded-full border border-[#E4E4E7] bg-[#F5F5F5] pr-4 pl-10 text-[13px] text-[#0D0D0F] focus:border-brand-primary focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          const count =
            cat === 'Semua'
              ? published.length
              : published.filter((a) => a.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`relative min-h-[38px] cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                active
                  ? 'text-white'
                  : 'border border-[#E4E4E7] bg-white text-[#52525B] hover:bg-[#F5F5F5]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="berita-cat-pill"
                  transition={CARD_SPRING}
                  className="absolute inset-0 rounded-full bg-[#0D0D0F]"
                />
              )}
              <span className="relative z-10">
                {cat} ({count})
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article, idx) => (
            <MotionCard key={article.id} delay={Math.min(idx * 0.05, 0.25)} className="h-full">
              <Link
                to={`/berita/${article.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E4E4E7] bg-[#F5F5F5] transition-colors hover:bg-white hover:shadow-lg hover:shadow-black/[0.04]"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#0E0E10]">
                  <img
                    src={article.coverUrl || '/images/kabinet.jpeg'}
                    alt={article.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase">
                      <span className="text-brand-primary">{article.category}</span>
                      <span className="inline-flex items-center gap-1 text-[#71717A]">
                        <CalendarBlank size={12} />
                        {article.date}
                      </span>
                    </div>
                    <h2 className="mt-2.5 text-[19px] leading-snug font-semibold text-[#0D0D0F] group-hover:text-brand-primary">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 line-clamp-3 text-[13px] leading-relaxed text-[#52525B]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E4E4E7] pt-4 text-[12px]">
                    <span className="truncate text-[#71717A]">{article.department}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#0D0D0F]">
                      Baca <ArrowUpRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            </MotionCard>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[20px] border border-[#E4E4E7] bg-[#F5F5F5] p-12 text-center">
          <p className="text-[15px] font-semibold text-[#0D0D0F]">
            {query.trim()
              ? `Tidak ada berita yang cocok dengan “${query}”.`
              : 'Belum ada berita pada kategori ini.'}
          </p>
          <p className="mt-1 text-[13px] text-[#52525B]">
            Pantau terus publikasi terbaru dari Departemen Media & Informasi HIMA K3 UNAIR.
          </p>
        </div>
      )}
    </div>
  );
}
