import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Cake } from '@phosphor-icons/react';
import { useApp } from '../../context/AppContext';

function getUpcomingBirthdays(
  list: { id: string; name: string; role: string; dept: string; birthday: string }[]
) {
  const today = new Date();
  const curYear = today.getFullYear();
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];

  return list
    .map((p) => {
      const m = p.birthday.match(/^(\d{2})-(\d{2})-(\d{4})$/);
      if (!m) return null;
      const day = Number(m[1]);
      const month = Number(m[2]) - 1;
      let next = new Date(curYear, month, day);
      if (next.getTime() < today.setHours(0, 0, 0, 0)) {
        next = new Date(curYear + 1, month, day);
      }
      const diffDays = Math.ceil((next.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
      return {
        ...p,
        diffDays: Math.max(0, diffDays),
        dateLabel: `${String(day).padStart(2, '0')} ${months[month]}`,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => a.diffDays - b.diffDays)
    .slice(0, 4);
}

export function AdminDashboardPage() {
  const { tickets, pengurus, oprecApplicants, branding } = useApp();

  const upcoming = useMemo(() => getUpcomingBirthdays(pengurus), [pengurus]);

  const activeCount = tickets.filter((t) => t.status !== 'Selesai' && t.status !== 'Ditolak').length;
  const desCount = tickets.filter((t) => t.type === 'DES').length;
  const mpCount = tickets.filter((t) => t.type === 'MP').length;

  return (
    <div className="p-6 lg:p-10">
      <div>
        <h1 className="text-[28px] font-semibold text-[#0D0D0F]">Dashboard Overview</h1>
        <p className="mt-1 text-[13px] text-[#52525B]">
          Ringkasan antrean layanan, konten, dan agenda pengurus {branding.cabinetName}.
        </p>
      </div>

      {/* 4 Stat Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-5">
          <p className="text-[12px] text-[#52525B]">Tiket layanan aktif</p>
          <p className="mt-2 text-[36px] leading-none font-semibold text-[#0D0D0F]">
            {String(activeCount).padStart(2, '0')}
          </p>
          <p className="mt-2 text-[12px] font-medium text-brand-primary">Total {tickets.length} tiket masuk</p>
        </div>
        <div className="rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-5">
          <p className="text-[12px] text-[#52525B]">Media Partner (#MP)</p>
          <p className="mt-2 text-[36px] leading-none font-semibold text-[#0D0D0F]">
            {String(mpCount).padStart(2, '0')}
          </p>
          <p className="mt-2 text-[12px] text-[#52525B]">Antrean verifikasi & publikasi</p>
        </div>
        <div className="rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-5">
          <p className="text-[12px] text-[#52525B]">Request Desain (#DES)</p>
          <p className="mt-2 text-[36px] leading-none font-semibold text-[#0D0D0F]">
            {String(desCount).padStart(2, '0')}
          </p>
          <p className="mt-2 text-[12px] text-[#71717A]">SLA standar H-7 Medinfo</p>
        </div>
        <div className="rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-5">
          <p className="text-[12px] text-[#52525B]">Pendaftar Oprec 2026</p>
          <p className="mt-2 text-[36px] leading-none font-semibold text-[#0D0D0F]">
            {String(oprecApplicants.length).padStart(2, '0')}
          </p>
          <p className="mt-2 text-[12px] font-medium text-brand-primary">
            ● {branding.oprecOpen ? 'Portal Oprec Dibuka' : 'Portal Ditutup'}
          </p>
        </div>
      </div>

      {/* Main Split: Recent Tickets & Upcoming Birthdays */}
      <div className="mt-8 grid gap-6 xl:grid-cols-12">
        <div className="rounded-2xl border border-[#E4E4E7] bg-white xl:col-span-8">
          <div className="flex items-center justify-between border-b border-[#E4E4E7] px-6 py-4">
            <h2 className="text-[15px] font-semibold text-[#0D0D0F]">Tiket Layanan Masuk Terbaru</h2>
            <Link
              to="/admin/layanan"
              className="inline-flex items-center gap-1 text-[12px] font-semibold text-brand-primary hover:underline"
            >
              Lihat semua <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="divide-y divide-[#E4E4E7]">
            {tickets.length > 0 ? (
              tickets.slice(0, 5).map((tk) => (
                <Link
                  key={tk.id}
                  to="/admin/layanan"
                  className="flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-[#F5F5F5]"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase text-brand-primary">
                      {tk.code} · {tk.organization}
                    </p>
                    <p className="truncate text-[14px] font-semibold text-[#0D0D0F]">{tk.title}</p>
                  </div>
                  <span className="shrink-0 text-[12px] font-semibold text-[#52525B]">
                    ● {tk.status}
                  </span>
                </Link>
              ))
            ) : (
              <div className="px-6 py-10 text-center text-[13px] text-[#71717A]">
                Belum ada tiket layanan masuk.
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Birthdays Synced from 118 Pengurus */}
        <div className="flex flex-col justify-between rounded-2xl bg-[#0E0E10] p-6 text-white xl:col-span-4">
          <div>
            <div className="flex items-center gap-2" style={{ color: 'var(--brand-accent)' }}>
              <Cake size={18} />
              <span className="text-[11px] font-semibold uppercase">
                PENGINGAT INTERNAL · {branding.shortCabinet.toUpperCase()}
              </span>
            </div>
            <h2 className="mt-2 text-[19px] font-semibold">Ulang Tahun Pengurus Terdekat</h2>

            <div className="mt-5 divide-y divide-[#27272A]">
              {upcoming.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-3 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-white">{p.name}</p>
                    <p className="truncate text-[11px] text-[#A1A1AA]">
                      {p.role} · {p.dept}
                    </p>
                  </div>
                  <span
                    className="shrink-0 text-[11px] font-semibold"
                    style={{ color: p.diffDays <= 7 ? 'var(--brand-accent)' : '#A1A1AA' }}
                  >
                    {p.dateLabel} (H-{p.diffDays})
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
