import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, MagnifyingGlass, Ticket } from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';
import { MotionCard, useGsapAnimations } from '../components/MotionPrimitives';

const STEPS = ['Antre Verifikasi', 'Diproses', 'Review & Revisi', 'Selesai'];

export function CekStatusPage() {
  const { tickets } = useApp();
  const [params] = useSearchParams();
  const initialCode = params.get('code') || '';
  const [query, setQuery] = useState(initialCode);
  const [searched, setSearched] = useState(initialCode);
  const pageRef = useRef<HTMLDivElement>(null);

  useGsapAnimations(pageRef);

  const normalized = searched.trim().replace(/^#/, '').toLowerCase();
  const found = normalized
    ? tickets.find(
        (t) =>
          t.code.replace(/^#/, '').toLowerCase() === normalized ||
          t.title.toLowerCase().includes(normalized)
      )
    : undefined;

  const stepIndex = found
    ? found.status === 'Ditolak'
      ? 2
      : Math.max(0, STEPS.indexOf(found.status))
    : 0;

  return (
    <div ref={pageRef} className="mx-auto max-w-[920px] px-6 py-16">
      <div data-gsap="hero-item" className="text-center">
        <p className="text-[12px] font-semibold uppercase" style={{ color: 'var(--brand-primary)' }}>
          [LAYANAN HIMA K3] CEK STATUS PENGAJUAN
        </p>
        <h1 className="mt-2 text-[40px] font-semibold text-[#0D0D0F] sm:text-[50px]">
          Cek Status Tiket.
        </h1>
        <p className="mt-2 text-[14px] text-[#52525B]">
          Masukkan kode resi Media Partner (#MP), Request Desain (#DES), Jaras (#JRS), Kastrat (#KST), atau Studi Banding (#STB).
        </p>
      </div>

      <form
        data-gsap="hero-item"
        onSubmit={(e) => {
          e.preventDefault();
          setSearched(query);
        }}
        className="mx-auto mt-8 flex max-w-[640px] items-center rounded-full border border-brand-primary bg-[#F5F5F5] p-1.5 pl-5"
      >
        <label htmlFor="ticket-code-search" className="sr-only">
          Masukkan kode resi tiket
        </label>
        <MagnifyingGlass size={18} aria-hidden="true" className="shrink-0 text-[#52525B]" />
        <input
          id="ticket-code-search"
          name="ticketCode"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Contoh: #MP-104 atau #DES-014"
          className="h-10 flex-1 bg-transparent px-3 text-center text-[15px] font-semibold text-[#0D0D0F] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#0D0D0F] px-5 text-[13px] font-semibold text-white hover:opacity-90"
        >
          <span>Lacak Tiket</span>
          <ArrowUpRight size={14} />
        </button>
      </form>

      {tickets.length > 0 && (
        <div className="mt-4 flex flex-wrap justify-center gap-2 text-[11px] text-[#71717A]">
          <span>Tiket terbaru:</span>
          {tickets.slice(0, 4).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setQuery(t.code);
                setSearched(t.code);
              }}
              className="cursor-pointer rounded-full border border-[#E4E4E7] px-2.5 py-0.5 font-medium text-[#0D0D0F] hover:bg-[#F5F5F5]"
            >
              {t.code}
            </button>
          ))}
        </div>
      )}

      {found ? (
        <MotionCard hoverLift={0} className="mt-10 overflow-hidden rounded-[22px] border border-[#E4E4E7] bg-white">
          <div className="bg-[#0E0E10] p-7 text-white sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2" style={{ color: 'var(--brand-accent)' }}>
                  <Ticket size={18} />
                  <span className="text-[11px] font-semibold uppercase">
                    TIKET {found.code} · {found.organization}
                  </span>
                </div>
                <h2 className="mt-2 text-[22px] font-semibold sm:text-[26px]">{found.title}</h2>
              </div>
              <span
                className="rounded-full border px-4 py-1.5 text-[12px] font-semibold"
                style={{
                  borderColor: 'var(--brand-accent)',
                  color: 'var(--brand-accent)',
                }}
              >
                ● {found.status}
              </span>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-4">
              {STEPS.map((st, idx) => {
                const isDone = idx < stepIndex;
                const isCurrent = idx === stepIndex;
                return (
                  <div
                    key={st}
                    className={`rounded-xl border p-4 ${
                      isCurrent
                        ? 'border-brand-accent bg-[#161618]'
                        : 'border-[#27272A] bg-[#141416]'
                    }`}
                  >
                    <p
                      className="text-[11px] font-semibold uppercase"
                      style={{
                        color: isCurrent ? 'var(--brand-accent)' : '#71717A',
                      }}
                    >
                      0{idx + 1} · {isDone ? 'SELESAI ✓' : isCurrent ? 'SEDANG BERJALAN ●' : 'MENUNGGU'}
                    </p>
                    <p
                      className={`mt-1.5 text-[14px] font-semibold ${
                        isDone || isCurrent ? 'text-white' : 'text-[#71717A]'
                      }`}
                    >
                      {st}
                    </p>
                    <p className="mt-1 text-[11px] text-[#71717A]">
                      {isCurrent ? found.updatedAt : isDone ? found.createdAt : '—'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-7 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-4">
              <div>
                <p className="text-[11px] font-semibold uppercase text-[#A1A1AA]">PENGAJU</p>
                <p className="mt-1 text-[13px] font-semibold text-[#0D0D0F]">{found.requester}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-[#A1A1AA]">PJ PENGURUS</p>
                <p className="mt-1 text-[13px] font-semibold text-[#0D0D0F]">
                  {found.pjName || 'Tim Terkait'}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-[#A1A1AA]">TARGET / JADWAL</p>
                <p className="mt-1 text-[13px] font-semibold text-[#0D0D0F]">
                  {found.targetDate || found.createdAt}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase text-[#A1A1AA]">TAUTAN BERKAS</p>
                {found.driveLink ? (
                  <a
                    href={found.driveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-[13px] font-semibold text-brand-primary hover:underline"
                  >
                    Buka Drive <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <p className="mt-1 text-[13px] text-[#71717A]">—</p>
                )}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#E4E4E7] bg-[#F5F5F5] p-5">
              <p className="text-[11px] font-semibold uppercase text-[#A1A1AA]">
                CATATAN PENGURUS TERBARU · {found.updatedAt}
              </p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#0D0D0F]">
                {found.adminNote}
              </p>
            </div>
          </div>
        </MotionCard>
      ) : searched.trim() ? (
        <div className="mt-10 rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-10 text-center">
          <p className="text-[15px] font-semibold text-[#0D0D0F]">
            Tiket “{searched}” tidak ditemukan.
          </p>
          <p className="mt-1 text-[13px] text-[#52525B]">
            Pastikan kode resi sesuai dengan kode yang diberikan saat pengajuan layanan.
          </p>
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-10 text-center">
          <p className="text-[15px] font-semibold text-[#0D0D0F]">
            Masukkan kode resi tiket untuk melacak progres.
          </p>
          <p className="mt-1 text-[13px] text-[#52525B]">
            Kode resi otomatis diterbitkan setelah Anda mengisi formulir layanan Internal atau Eksternal.
          </p>
        </div>
      )}
    </div>
  );
}
