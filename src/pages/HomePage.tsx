import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Minus, Play, Plus } from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';
import { DEPARTMENTS } from '../data/seedData';
import {
  CARD_SPRING,
  EDITORIAL_EASE,
  MotionCard,
  useGsapAnimations,
} from '../components/MotionPrimitives';
import type { DepartmentKey, Pengurus } from '../types';

function MemberCarousel({ members }: { members: Pengurus[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const slide = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className="min-w-0 w-full lg:col-span-7">
      {members.length > 1 && (
        <div
          className={`mb-3 flex items-center justify-between gap-3 ${
            members.length <= 3 ? 'sm:hidden' : ''
          }`}
        >
          <p className="text-[11px] font-medium text-[#A1A1AA]">
            Geser untuk melihat semua {members.length} pengurus
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => slide(-1)}
              aria-label="Pengurus sebelumnya"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#27272A] bg-[#161618] text-[#FAFAFA] transition-colors hover:border-[#52525B]"
            >
              <ArrowLeft size={14} weight="bold" />
            </button>
            <button
              type="button"
              onClick={() => slide(1)}
              aria-label="Pengurus berikutnya"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#27272A] bg-[#161618] text-[#FAFAFA] transition-colors hover:border-[#52525B]"
            >
              <ArrowLeft size={14} weight="bold" className="rotate-180" />
            </button>
          </div>
        </div>
      )}

      <div
        ref={scrollerRef}
        data-lenis-prevent
        className="flex w-full touch-pan-x snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-color:#3F3F46_transparent] [scrollbar-width:thin] [-webkit-overflow-scrolling:touch]"
      >
        {members.map((m, idx) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: Math.min(idx * 0.03, 0.24), ease: EDITORIAL_EASE }}
            whileHover={{ y: -3, borderColor: '#52525B', transition: CARD_SPRING }}
            className="flex w-[240px] shrink-0 snap-start items-center gap-3 rounded-xl border border-[#27272A] bg-[#161618] p-3.5 sm:w-[calc((100%-24px)/3)]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#27272A] text-[12px] font-semibold text-white">
              {m.name
                .split(' ')
                .slice(0, 2)
                .map((w) => w[0])
                .join('')}
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-white">
                {m.name}
              </p>
              <p className="truncate text-[11px] text-[#A1A1AA]">{m.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const HEBAT_MISSIONS = [
  {
    pill: '01 · HARMONISASI',
    title: 'Harmonisasi Sinergi',
    desc: 'Iklim kekeluargaan suportif dan koordinasi erat mahasiswa, dosen, serta tendik.',
    offsetClass: 'md:mt-0',
    accent: false,
  },
  {
    pill: '02 · EKSPRESIF',
    title: 'Aspiratif & Kolaboratif',
    desc: 'Ruang inklusif kebebasan berpendapat serta jejaring strategis eksternal.',
    offsetClass: 'md:mt-6',
    accent: false,
  },
  {
    pill: '03 · BERDAYA GUNA',
    title: 'Berdaya Guna',
    desc: 'Pengembangan potensi anggota untuk menghasilkan karya nyata bagi masyarakat.',
    offsetClass: 'md:mt-12',
    accent: true,
  },
  {
    pill: '04 · AKSI PROAKTIF',
    title: 'Gagasan Inovatif',
    desc: 'Budaya kerja proaktif dan inovasi berkelanjutan dalam setiap program kerja.',
    offsetClass: 'md:mt-20',
    accent: false,
  },
  {
    pill: '05 · TRANSFORMASI',
    title: 'Berkelanjutan',
    desc: 'Pengembangan sistematis untuk menjaga relevansi kinerja jangka panjang.',
    offsetClass: 'md:mt-28',
    accent: false,
  },
];

export function HomePage() {
  const { branding, pengurus, news, gallery } = useApp();
  const [selectedDept, setSelectedDept] = useState<DepartmentKey>('BPH');
  const [playVideo, setPlayVideo] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useGsapAnimations(pageRef);

  const publishedNews = news.filter((n) => n.status === 'Terbit Publik');
  const kahima = pengurus.find((p) => p.role.toLowerCase().includes('ketua himpunan') && !p.role.toLowerCase().includes('wakil'));
  const wakahima = pengurus.find((p) => p.role.toLowerCase().includes('wakil ketua'));

  return (
    <div ref={pageRef} className="bg-white">
      {/* 01 Lumóra Rounded Hero */}
      <section className="mx-auto max-w-[1440px] px-4 pt-3 lg:px-8">
        <div className="overflow-hidden rounded-[24px] border border-[#E4E4E7] bg-[#F5F5F5]">
          {/* Upper Typographic Band */}
          <div className="flex flex-col justify-between gap-8 px-6 py-10 lg:flex-row lg:items-center lg:px-12 lg:py-12">
            <div data-gsap="hero-item">
              <div className="flex items-start gap-2">
                <h1 className="wordmark-tight text-[64px] leading-none font-medium text-[#0D0D0F] sm:text-[96px] lg:text-[104px]">
                  Adyanala
                </h1>
                <span
                  className="mt-1 flex flex-col text-[28px] leading-[1.05] font-medium sm:text-[34px]"
                  style={{ color: 'var(--brand-primary)' }}
                >
                  <span>2</span>
                  <span>6</span>
                </span>
              </div>
            </div>

            <div data-gsap="hero-item" className="max-w-[380px] space-y-4">
              <p className="text-[14px] leading-[22px] font-medium text-[#52525B]">
                {branding.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/proker"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0F] px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:scale-[1.02] hover:opacity-90 active:scale-[0.98]"
                >
                  <span>Jelajahi Proker</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Hero Visual Stage with Full Uncropped Cabinet Photo + Frosted Glass Card */}
          <div className="relative bg-[#0E0E10]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0E10] sm:aspect-[1920/806] sm:min-h-[380px] sm:max-h-[600px]">
              <img
                data-gsap="parallax"
                src="/images/kabinet-hero.jpeg"
                alt="Foto Bersama Kabinet Adyanala 2026 HIMA K3 UNAIR"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-center will-change-transform"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(14,14,16,0.04) 0%, rgba(14,14,16,0.12) 56%, rgba(14,14,16,0.84) 100%)',
                }}
              />
            </div>

            <div className="relative flex flex-col justify-between gap-5 bg-[#0E0E10] p-5 sm:absolute sm:inset-x-0 sm:bottom-0 sm:flex-row sm:items-end sm:gap-6 sm:bg-transparent sm:p-6 lg:px-12 lg:pb-9">
              <div data-gsap="hero-item">
                <p className="text-[12px] font-medium text-[#A1A1AA]">
                  Digerakkan oleh 7 Departemen, BPH & Dewan Pengawas Himpunan
                </p>
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-medium text-white sm:gap-x-5">
                  {['Sekben', 'Ilpres', 'PSDM', 'Hublu', 'Medinfo', 'Ekraf', 'Seniora', 'DPH'].map(
                    (d) => (
                      <span key={d}>{d}</span>
                    )
                  )}
                </div>
              </div>

              {/* Frosted Glassmorphism Spotlight Card */}
              <div data-gsap="hero-card" className="w-full sm:max-w-[272px]">
              {(() => {
                const agendaHref = branding.agendaLink?.trim() || '/proker';
                const isExternal = /^https?:\/\//i.test(agendaHref);
                const cardContent = (
                  <>
                    <div className="glass-inner flex h-28 flex-col justify-between rounded-[10px] p-3">
                      <span
                        className="text-[11px] font-semibold uppercase"
                        style={{ color: 'var(--brand-accent)' }}
                      >
                        {branding.agendaLabel || 'AGENDA TERDEKAT'}
                      </span>
                      <p className="line-clamp-2 text-[14px] font-semibold text-[#FAFAFA]">
                        {branding.agendaTitle || 'Seminar Nasional K3 2026'}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[12px] font-medium text-[#FAFAFA]">
                          {branding.agendaOrganizer || branding.cabinetName}
                        </p>
                        <p className="truncate text-[11px] text-[#D4D4D8]">
                          {branding.agendaDatePlace || 'Segera hadir'}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="shrink-0 text-[#FAFAFA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </>
                );
                const cardClass =
                  'glass-card group block w-full rounded-2xl p-4 text-white transition-transform hover:-translate-y-1';

                return isExternal ? (
                  <a
                    href={agendaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClass}
                  >
                    {cardContent}
                  </a>
                ) : (
                  <Link to={agendaHref} className={cardClass}>
                    {cardContent}
                  </Link>
                );
              })()}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 About Us & Two-Tone Visi + 4-Card Bento */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
        <div data-gsap="reveal" className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="text-[12px] font-medium text-[#52525B]">[01] Tentang HIMA K3</p>
            <p className="mt-2 text-[13px] text-[#52525B]">
              Visi & identitas {branding.cabinetName} periode {branding.period}.
            </p>
          </div>
          <div className="lg:col-span-9">
            <h2 className="text-[28px] leading-[1.2] font-medium text-[#0D0D0F] sm:text-[38px]">
              Kami percaya himpunan terbaik tidak dibangun dari sekadar seremoni, melainkan dari ruang harmonisasi —{' '}
              <span className="text-[#52525B]">
                yang menjamin kebebasan berekspresi, menyalurkan aspirasi, dan melahirkan transformasi nyata bagi mahasiswa K3 serta masyarakat.
              </span>
            </h2>
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <MotionCard
            delay={0}
            className="flex min-h-[220px] flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-6"
          >
            <div className="flex items-center gap-1.5">
              <span className="h-7 w-7 rounded-full bg-[#0D0D0F]" />
              <span className="h-7 w-7 rounded-full bg-[#52525B]" />
              <span className="h-7 w-7 rounded-full bg-brand-primary" />
              <span className="h-7 w-7 rounded-full bg-[#A1A1AA]" />
            </div>
            <div>
              <p className="text-[12px] text-[#52525B]">Pengurus aktif kabinet</p>
              <p
                data-gsap="count"
                data-count-to={pengurus.length}
                className="mt-1 text-[44px] leading-none font-medium text-[#0D0D0F]"
              >
                {pengurus.length}
              </p>
            </div>
          </MotionCard>

          <MotionCard
            delay={0.06}
            className="flex min-h-[220px] flex-col justify-between rounded-2xl bg-[#0E0E10] p-6 text-white"
          >
            <div>
              <p className="text-[12px] text-[#A1A1AA]">Program kerja & agenda</p>
              <p
                data-gsap="count"
                data-count-to="24"
                data-count-suffix="+"
                className="mt-1 text-[44px] leading-none font-medium"
              >
                24+
              </p>
            </div>
            <p className="text-[12px] leading-relaxed text-[#A1A1AA]">
              Dirancang lintas 7 departemen, BPH & DPH untuk keilmuan, kaderisasi, dan pengabdian K3.
            </p>
          </MotionCard>

          <MotionCard
            delay={0.12}
            className="flex min-h-[220px] flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-6"
          >
            <p className="text-[12px] leading-relaxed text-[#52525B]">
              Mahasiswa aktif Program Studi D-IV Keselamatan dan Kesehatan Kerja UNAIR.
            </p>
            <div>
              <p className="text-[12px] text-[#52525B]">Mahasiswa K3 aktif</p>
              <p
                data-gsap="count"
                data-count-to="320"
                data-count-suffix="+"
                className="mt-1 text-[44px] leading-none font-medium text-[#0D0D0F]"
              >
                320+
              </p>
            </div>
          </MotionCard>

          <MotionCard
            delay={0.18}
            className="flex min-h-[220px] flex-col justify-between rounded-2xl bg-[#0E0E10] p-6 text-white"
          >
            <div>
              <p className="text-[12px] text-[#A1A1AA]">Periode</p>
              <p className="mt-1 text-[44px] leading-none font-medium">2026</p>
            </div>
            <p className="text-[12px] leading-relaxed text-[#A1A1AA]">
              Periode kepengurusan Kabinet Adyanala HIMA D-IV K3 Universitas Airlangga.
            </p>
          </MotionCard>
        </div>
      </section>

      {/* 04 5 Misi HEBAT Stepped Timeline */}
      <section className="mx-auto max-w-[1440px] overflow-x-clip border-t border-[#E4E4E7] px-6 py-20 lg:px-12">
        <div data-gsap="reveal" className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] font-medium text-[#52525B]">
              [02] Misi HEBAT {branding.cabinetName}
            </p>
            <h2 className="mt-2 text-[34px] font-medium text-[#0D0D0F] sm:text-[42px]">
              Lima Pilar Aksi Nyata.
            </h2>
          </div>
          <p className="max-w-md text-[13px] leading-relaxed text-[#52525B]">
            Landasan gerak setiap departemen selama satu periode kepengurusan untuk menghasilkan dampak berkelanjutan.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.14,
              },
            },
          }}
          className="mt-12 grid gap-4 md:grid-cols-5"
        >
          {HEBAT_MISSIONS.map((m) => (
            <motion.div
              key={m.pill}
              variants={{
                hidden: { opacity: 0, x: -48, scale: 0.97 },
                visible: {
                  opacity: 1,
                  x: 0,
                  scale: 1,
                  transition: { duration: 0.58, ease: EDITORIAL_EASE },
                },
              }}
              whileHover={{ y: -5, transition: CARD_SPRING }}
              whileTap={{ scale: 0.99 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-5 transition-colors hover:border-[#D4D4D8] hover:bg-white hover:shadow-lg hover:shadow-black/[0.04] md:min-h-[300px]"
            >
              <div className={m.offsetClass}>
                <div
                  className={`inline-flex w-full items-center rounded-lg px-3 py-2 text-[11px] font-semibold uppercase tracking-wide ${
                    m.accent ? 'text-white' : 'bg-[#0E0E10] text-[#FAFAFA]'
                  }`}
                  style={m.accent ? { backgroundColor: 'var(--brand-primary)' } : undefined}
                >
                  {m.pill}
                </div>
              </div>
              <div className="mt-4 md:mt-8">
                <h3 className="text-[17px] font-semibold text-[#0D0D0F]">{m.title}</h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[#52525B]">{m.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 05 Company Profile Video */}
      <section className="mx-auto max-w-[1440px] px-4 py-8 lg:px-8">
        <div data-gsap="reveal" className="overflow-hidden rounded-[24px] bg-[#0E0E10]">
          {playVideo ? (
            <div className="aspect-video w-full">
              <iframe
                src={`${branding.youtubeUrl}?autoplay=1`}
                title="Company Profile HIMA K3 UNAIR 2026"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="relative flex min-h-[420px] flex-col items-center justify-center p-8 text-center text-white">
              <img
                src="/images/kabinet.jpeg"
                alt="Video Company Profile"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-25"
              />
              <motion.button
                type="button"
                onClick={() => setPlayVideo(true)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                transition={CARD_SPRING}
                className="relative z-10 flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-white text-[#0D0D0F] shadow-xl"
                aria-label="Putar Company Profile"
              >
                <Play size={24} weight="fill" />
              </motion.button>
              <h3 className="relative z-10 mt-6 text-[22px] font-medium sm:text-[28px]">
                Company Profile HIMA K3 UNAIR — {branding.cabinetName}
              </h3>
              <p className="relative z-10 mt-2 text-[11px] uppercase text-[#A1A1AA]">
                COMPANY PROFILE · DEPARTEMEN MEDIA & INFORMASI
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 06 People Behind HIMA (All 9 Separate BPH, DPH & Departments) */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 lg:px-8">
        <div className="rounded-[24px] bg-[#0E0E10] px-6 py-14 text-[#FAFAFA] lg:px-14">
          <div data-gsap="reveal" className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] uppercase text-[#A1A1AA]">
                [03] PEOPLE BEHIND HIMA K3 · {pengurus.length} PENGURUS
              </p>
              <h2 className="mt-2 text-[36px] leading-[1.08] font-medium sm:text-[48px]">
                Penggerak {branding.cabinetName}.
              </h2>
            </div>

            <div className="max-w-lg lg:text-right">
              <p className="text-[13px] text-[#A1A1AA]">
                Pilih departemen untuk menelusuri jajaran pengurus dan program kerja periode {branding.period}.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 lg:justify-end">
                {DEPARTMENTS.map((dept) => {
                  const active = selectedDept === dept.key;
                  return (
                    <button
                      key={dept.key}
                      type="button"
                      onClick={() => setSelectedDept(dept.key)}
                      className={`relative min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-[12px] font-medium transition-colors sm:min-h-[34px] sm:px-3.5 sm:py-1.5 ${
                        active
                          ? 'text-[#0D0D0F]'
                          : 'border border-[#27272A] text-[#A1A1AA] hover:border-[#52525B] hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="home-dept-pill"
                          transition={CARD_SPRING}
                          className="absolute inset-0 rounded-full bg-white"
                        />
                      )}
                      <span className="relative z-10">{dept.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-12 divide-y divide-[#27272A] border-t border-[#27272A]">
            {DEPARTMENTS.map((dept) => {
              const isExpanded = selectedDept === dept.key;
              const members = pengurus.filter((p) => p.dept === dept.key);

              return (
                <div key={dept.key} className="py-6">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setSelectedDept(dept.key)}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 text-left"
                  >
                    <div className="flex flex-1 flex-col gap-2 lg:flex-row lg:items-center lg:gap-8">
                      <span
                        className="w-12 shrink-0 text-[12px] font-medium transition-colors"
                        style={{ color: isExpanded ? 'var(--brand-accent)' : '#A1A1AA' }}
                      >
                        {dept.index}
                      </span>
                      <span className="w-full max-w-[360px] text-[20px] font-medium text-[#FAFAFA] sm:text-[22px]">
                        {dept.title}
                      </span>
                      {!isExpanded && (
                        <span className="flex-1 text-[13px] text-[#A1A1AA]">
                          {dept.prokers.join(', ')}.
                        </span>
                      )}
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#27272A] text-[#A1A1AA] transition-transform sm:h-9 sm:w-9">
                      {isExpanded ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key={`dept-body-${dept.key}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:pl-20">
                          <div className="min-w-0 lg:col-span-5">
                            <div className="flex items-center gap-3">
                              <img
                                src={dept.logo}
                                alt={dept.title}
                                loading="lazy"
                                decoding="async"
                                className="h-10 w-10 rounded-xl bg-[#161618] object-contain p-1.5"
                              />
                              <span className="text-[12px] font-medium text-[#A1A1AA]">
                                {members.length} Pengurus Aktif
                              </span>
                            </div>
                            <p className="mt-3 text-[13px] leading-relaxed text-[#A1A1AA]">
                              {dept.description}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              {dept.prokers.map((pk) => (
                                <span
                                  key={pk}
                                  className="rounded-full border border-[#27272A] bg-[#161618] px-3 py-1 text-[11px] text-[#D4D4D8]"
                                >
                                  {pk}
                                </span>
                              ))}
                            </div>
                          </div>

                          <MemberCarousel members={members} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#27272A] pt-6">
            <p className="text-[11px] uppercase text-[#A1A1AA]">
              TOTAL {pengurus.length} PENGURUS AKTIF · PERIODE {branding.period}
            </p>
            <Link
              to="/pengurus"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[#0D0D0F] transition-all hover:scale-[1.02] hover:opacity-90 active:scale-[0.98]"
            >
              <span>Lihat Direktori Pengurus</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 07 Pesan & Kesan Pimpinan */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12">
        <div data-gsap="reveal" className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] uppercase text-[#52525B]">
              [04] PESAN & KESAN PIMPINAN KABINET
            </p>
            <h2 className="mt-2 text-[34px] font-medium text-[#0D0D0F] sm:text-[42px]">
              Suara di Balik Adyanala.
            </h2>
          </div>
          <p className="max-w-md text-[13px] text-[#52525B]">
            Sambutan Ketua & Wakil Ketua Himpunan Mahasiswa D-IV K3 UNAIR periode {branding.period}.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <MotionCard
            delay={0}
            className="flex min-h-[290px] flex-col justify-between rounded-2xl bg-[#0E0E10] p-7 text-white"
          >
            <div>
              <span className="text-[11px] font-semibold uppercase" style={{ color: 'var(--brand-accent)' }}>
                KABINET ADYANALA · 2026
              </span>
              <h3 className="mt-3 text-[48px] leading-none font-medium tracking-[-0.06em]">
                HEBAT
              </h3>
            </div>
            <p className="mt-8 text-[12px] leading-relaxed text-[#A1A1AA]">
              Harmonisasi · Ekspresif · Berdaya Guna · Aksi Proaktif · Transformasi Berkelanjutan.
            </p>
          </MotionCard>

          <MotionCard
            delay={0.08}
            className="flex min-h-[290px] flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-7"
          >
            <div>
              <span
                className="block text-[32px] leading-none font-bold"
                style={{ color: 'var(--brand-primary)' }}
              >
                “
              </span>
              <p className="mt-3 text-[15px] leading-relaxed text-[#0D0D0F]">
                {branding.kahimaQuote ||
                  'HIMA K3 bukan sekadar tempat menjalankan program kerja, melainkan rumah tumbuh bersama — tempat mahasiswa K3 bebas menyuarakan gagasan dan memberi dampak nyata bagi masyarakat.'}
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3">
              {branding.kahimaPhotoUrl?.trim() ? (
                <img
                  src={branding.kahimaPhotoUrl}
                  alt={branding.kahimaName || kahima?.name || 'Ketua Himpunan'}
                  loading="lazy"
                  className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-[#E4E4E7]"
                />
              ) : (
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0D0D0F] text-[12px] font-semibold text-white">
                  {(branding.kahimaName || kahima?.name || 'GF')
                    .split(' ')
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join('')}
                </span>
              )}
              <div>
                <p className="text-[14px] font-semibold text-[#0D0D0F]">
                  {branding.kahimaName?.trim() ||
                    kahima?.name?.split(' ').slice(0, 2).join(' ') ||
                    'Gustyas Fahmi'}
                </p>
                <p className="text-[12px] text-[#52525B]">
                  {branding.kahimaRole?.trim() || 'Ketua Himpunan · HIMA K3 UNAIR'}
                </p>
              </div>
            </div>
          </MotionCard>

          <MotionCard
            delay={0.16}
            className="flex min-h-[290px] flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-7"
          >
            <div>
              <span className="block text-[32px] leading-none font-bold text-[#52525B]">
                “
              </span>
              <p className="mt-3 text-[15px] leading-relaxed text-[#0D0D0F]">
                {branding.wakahimaQuote ||
                  'Sinergi antardepartemen, keterbukaan layanan digital, dan semangat kolaborasi menjadi kunci agar setiap langkah Kabinet Adyanala terasa dekat dan relevan bagi seluruh mahasiswa.'}
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3">
              {branding.wakahimaPhotoUrl?.trim() ? (
                <img
                  src={branding.wakahimaPhotoUrl}
                  alt={branding.wakahimaName || wakahima?.name || 'Wakil Ketua Himpunan'}
                  loading="lazy"
                  className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-[#E4E4E7]"
                />
              ) : (
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#52525B] text-[12px] font-semibold text-white">
                  {(branding.wakahimaName || wakahima?.name || 'KA')
                    .split(' ')
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join('')}
                </span>
              )}
              <div>
                <p className="text-[14px] font-semibold text-[#0D0D0F]">
                  {branding.wakahimaName?.trim() ||
                    wakahima?.name?.split(' ').slice(0, 2).join(' ') ||
                    'Kisa Audrey'}
                </p>
                <p className="text-[12px] text-[#52525B]">
                  {branding.wakahimaRole?.trim() || 'Wakil Ketua Himpunan · HIMA K3 UNAIR'}
                </p>
              </div>
            </div>
          </MotionCard>
        </div>
      </section>

      {/* 08 Galeri HIMA (Lumóra Rounded Editorial Bento) */}
      <section id="galeri" className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12">
        <div data-gsap="reveal" className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] uppercase text-[#52525B]">[05] GALERI KEGIATAN HIMA K3</p>
            <h2 className="mt-2 text-[34px] font-medium text-[#0D0D0F] sm:text-[42px]">
              Dokumentasi Pilihan.
            </h2>
          </div>
          <Link
            to="/proker"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0D0D0F] hover:underline"
          >
            <span>Lihat Program Kerja</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {gallery.length > 0 ? (
          (() => {
            const ordered = [...gallery].sort((a, b) => {
              if (a.featured && !b.featured) return -1;
              if (!a.featured && b.featured) return 1;
              return (a.order ?? 0) - (b.order ?? 0);
            });
            const primary = ordered[0];
            const secondary = ordered.slice(1, 3);
            const extras = ordered.slice(3);

            const renderCardContent = (
              item: (typeof ordered)[number],
              isPrimary: boolean
            ) => {
              const hasImage = Boolean(item.imageUrl?.trim());
              const isLight = !hasImage && item.theme === 'light';
              const bgClass = hasImage
                ? 'bg-[#0E0E10] text-white'
                : item.theme === 'light'
                  ? 'border border-[#E4E4E7] bg-[#F5F5F5] text-[#0D0D0F]'
                  : item.theme === 'slate'
                    ? 'bg-[#161B22] text-white'
                    : 'bg-[#0E0E10] text-white';

              const inner = (
                <div
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] ${
                    isPrimary ? 'min-h-[380px] p-8' : 'min-h-[180px] p-7'
                  } ${bgClass}`}
                >
                  {hasImage && (
                    <>
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25"
                      />
                    </>
                  )}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-semibold uppercase ${
                        isLight ? 'text-[#52525B]' : ''
                      }`}
                      style={isLight ? undefined : { color: 'var(--brand-accent)' }}
                    >
                      {item.label}
                    </span>
                    {item.link && (
                      <ArrowUpRight
                        size={15}
                        className={`shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isLight ? 'text-[#0D0D0F]' : 'text-white/80'
                        }`}
                      />
                    )}
                  </div>
                  <div className="relative z-10 mt-6">
                    <h3
                      className={`font-medium ${
                        isPrimary ? 'text-[24px] sm:text-[28px]' : 'text-[20px]'
                      } ${isLight ? 'text-[#0D0D0F]' : 'text-white'}`}
                    >
                      {item.title}
                    </h3>
                    {item.description && (
                      <p
                        className={`mt-2 text-[13px] leading-relaxed ${
                          isLight ? 'text-[#52525B]' : 'text-white/75'
                        }`}
                      >
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              );

              if (item.link?.trim()) {
                const href = item.link.trim();
                const isExternal = /^https?:\/\//i.test(href);
                return isExternal ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    {inner}
                  </a>
                ) : (
                  <Link to={href} className="block h-full">
                    {inner}
                  </Link>
                );
              }
              return inner;
            };

            return (
              <>
                <div className="mt-10 grid gap-5 lg:grid-cols-12">
                  <MotionCard
                    key={primary.id}
                    delay={0}
                    className={secondary.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}
                  >
                    {renderCardContent(primary, true)}
                  </MotionCard>

                  {secondary.length > 0 && (
                    <div className="grid gap-5 lg:col-span-5">
                      {secondary.map((item, idx) => (
                        <MotionCard key={item.id} delay={0.08 + idx * 0.06}>
                          {renderCardContent(item, false)}
                        </MotionCard>
                      ))}
                    </div>
                  )}
                </div>

                {extras.length > 0 && (
                  <div className="mt-5 grid gap-5 md:grid-cols-3">
                    {extras.map((item, idx) => (
                      <MotionCard key={item.id} delay={idx * 0.06}>
                        {renderCardContent(item, false)}
                      </MotionCard>
                    ))}
                  </div>
                )}
              </>
            );
          })()
        ) : (
          <div className="mt-10 rounded-[24px] border border-[#E4E4E7] bg-[#F5F5F5] p-10 text-center">
            <p className="text-[14px] font-medium text-[#0D0D0F]">
              Belum ada dokumentasi pilihan saat ini.
            </p>
            <p className="mt-1 text-[13px] text-[#52525B]">
              Dokumentasi kegiatan terbaru HIMA K3 UNAIR akan segera hadir di sini.
            </p>
          </div>
        )}
      </section>

      {/* 09 Berita Terbaru */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12">
        <div data-gsap="reveal" className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] uppercase text-[#52525B]">[06] BERITA & PUBLIKASI TERBARU</p>
            <h2 className="mt-2 text-[34px] font-medium text-[#0D0D0F] sm:text-[42px]">
              Kabar Terbaru K3 UNAIR.
            </h2>
          </div>
          <Link
            to="/proker"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-5 py-2.5 text-[13px] font-medium text-[#0D0D0F] transition-colors hover:bg-[#E4E4E7]/60"
          >
            <span>Lihat Semua Berita</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {publishedNews.length > 0 ? (
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {publishedNews.slice(0, 3).map((article, idx) => (
              <MotionCard key={article.id} delay={idx * 0.07} className="h-full">
                <Link
                  to={`/berita/${article.slug}`}
                  className="group flex h-full flex-col justify-between rounded-[20px] border border-[#E4E4E7] bg-[#F5F5F5] p-7 transition-colors hover:bg-white hover:shadow-lg hover:shadow-black/[0.04]"
                >
                  <div>
                    <p
                      className="text-[11px] font-semibold uppercase"
                      style={{ color: idx === 0 ? 'var(--brand-primary)' : '#52525B' }}
                    >
                      {article.department} · {article.date}
                    </p>
                    <h3 className="mt-3 text-[19px] leading-snug font-medium text-[#0D0D0F] group-hover:text-brand-primary">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-[13px] leading-relaxed text-[#52525B]">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1 text-[12px] font-semibold text-[#0D0D0F]">
                    <span>Baca artikel</span>
                    <ArrowUpRight size={13} />
                  </div>
                </Link>
              </MotionCard>
            ))}
          </div>
        ) : (
          <MotionCard hoverLift={0} className="mt-10 rounded-[20px] border border-[#E4E4E7] bg-[#F5F5F5] p-10 text-center">
            <p className="text-[14px] font-medium text-[#0D0D0F]">
              Belum ada kabar terbaru saat ini.
            </p>
            <p className="mt-1 text-[12px] text-[#52525B]">
              Berita kegiatan dan publikasi resmi HIMA K3 UNAIR akan segera hadir di sini.
            </p>
          </MotionCard>
        )}
      </section>
    </div>
  );
}
