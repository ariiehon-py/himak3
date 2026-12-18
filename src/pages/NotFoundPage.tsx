import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from '@phosphor-icons/react';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-[720px] flex-col items-center justify-center px-6 py-20 text-center">
      <span
        className="rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide"
        style={{ color: 'var(--brand-primary)' }}
      >
        404 · HALAMAN TIDAK DITEMUKAN
      </span>
      <h1 className="wordmark-tight mt-5 text-[42px] leading-tight font-semibold text-[#0D0D0F] sm:text-[56px]">
        Halaman tidak tersedia.
      </h1>
      <p className="mt-3 max-w-md text-[14px] leading-relaxed text-[#52525B]">
        Tautan yang Anda buka mungkin sudah dipindahkan atau salah ketik. Silakan kembali ke Beranda atau pilih menu di bawah ini.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0F] px-5 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
        >
          <ArrowLeft size={14} />
          <span>Kembali ke Beranda</span>
        </Link>
        <Link
          to="/berita"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-5 py-2.5 text-[13px] font-medium text-[#0D0D0F] hover:bg-[#E4E4E7]/60"
        >
          <span>Berita K3</span>
          <ArrowUpRight size={14} />
        </Link>
        <Link
          to="/proker"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-5 py-2.5 text-[13px] font-medium text-[#0D0D0F] hover:bg-[#E4E4E7]/60"
        >
          <span>Program Kerja</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
