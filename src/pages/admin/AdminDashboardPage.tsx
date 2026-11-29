import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Cake, CalendarBlank, CheckCircle } from '@phosphor-icons/react';
import { useApp } from '../../context/AppContext';
import { MotionCard } from '../../components/MotionPrimitives';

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
  const { tickets, pengurus, oprecApplicants, branding, updateBranding } = useApp();

  const [agendaLabel, setAgendaLabel] = useState(branding.agendaLabel);
  const [agendaTitle, setAgendaTitle] = useState(branding.agendaTitle);
  const [agendaOrganizer, setAgendaOrganizer] = useState(branding.agendaOrganizer);
  const [agendaDatePlace, setAgendaDatePlace] = useState(branding.agendaDatePlace);
  const [agendaLink, setAgendaLink] = useState(branding.agendaLink);
  const [agendaSaved, setAgendaSaved] = useState(false);

  useEffect(() => {
    setAgendaLabel(branding.agendaLabel);
    setAgendaTitle(branding.agendaTitle);
    setAgendaOrganizer(branding.agendaOrganizer);
    setAgendaDatePlace(branding.agendaDatePlace);
    setAgendaLink(branding.agendaLink);
  }, [
    branding.agendaLabel,
    branding.agendaTitle,
    branding.agendaOrganizer,
    branding.agendaDatePlace,
    branding.agendaLink,
  ]);

  const handleSaveAgenda = (e: React.FormEvent) => {
    e.preventDefault();
    updateBranding({
      agendaLabel: agendaLabel.trim() || 'AGENDA TERDEKAT',
      agendaTitle: agendaTitle.trim() || 'Agenda HIMA K3 UNAIR',
      agendaOrganizer: agendaOrganizer.trim() || branding.cabinetName,
      agendaDatePlace: agendaDatePlace.trim() || 'Segera hadir',
      agendaLink: agendaLink.trim() || '/proker',
    });
    setAgendaSaved(true);
    setTimeout(() => setAgendaSaved(false), 2500);
  };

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
        <MotionCard delay={0} className="rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-5">
          <p className="text-[12px] text-[#52525B]">Tiket layanan aktif</p>
          <p className="mt-2 text-[36px] leading-none font-semibold text-[#0D0D0F]">
            {String(activeCount).padStart(2, '0')}
          </p>
          <p className="mt-2 text-[12px] font-medium text-brand-primary">Total {tickets.length} tiket masuk</p>
        </MotionCard>
        <MotionCard delay={0.05} className="rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-5">
          <p className="text-[12px] text-[#52525B]">Media Partner (#MP)</p>
          <p className="mt-2 text-[36px] leading-none font-semibold text-[#0D0D0F]">
            {String(mpCount).padStart(2, '0')}
          </p>
          <p className="mt-2 text-[12px] text-[#52525B]">Antrean verifikasi & publikasi</p>
        </MotionCard>
        <MotionCard delay={0.1} className="rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-5">
          <p className="text-[12px] text-[#52525B]">Request Desain (#DES)</p>
          <p className="mt-2 text-[36px] leading-none font-semibold text-[#0D0D0F]">
            {String(desCount).padStart(2, '0')}
          </p>
          <p className="mt-2 text-[12px] text-[#71717A]">SLA standar H-7 Medinfo</p>
        </MotionCard>
        <MotionCard delay={0.15} className="rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-5">
          <p className="text-[12px] text-[#52525B]">Pendaftar Oprec 2026</p>
          <p className="mt-2 text-[36px] leading-none font-semibold text-[#0D0D0F]">
            {String(oprecApplicants.length).padStart(2, '0')}
          </p>
          <p className="mt-2 text-[12px] font-medium text-brand-primary">
            ● {branding.oprecOpen ? 'Portal Oprec Dibuka' : 'Portal Ditutup'}
          </p>
        </MotionCard>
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

      {/* Agenda Mendatang (Beranda Hero Spotlight) Editor */}
      <div className="mt-8 grid gap-6 xl:grid-cols-12">
        <form
          onSubmit={handleSaveAgenda}
          className="space-y-4 rounded-2xl border border-[#E4E4E7] bg-white p-6 xl:col-span-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4E7] pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F5F5] text-brand-primary">
                <CalendarBlank size={18} weight="bold" />
              </span>
              <div>
                <h2 className="text-[15px] font-semibold text-[#0D0D0F]">
                  Agenda Mendatang (Kartu Beranda)
                </h2>
                <p className="text-[12px] text-[#52525B]">
                  Edit kartu agenda yang tampil di bagian kanan bawah banner Beranda secara langsung.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="agenda-label"
                className="block text-[12px] font-semibold text-[#0D0D0F]"
              >
                Label Atas
              </label>
              <input
                id="agenda-label"
                value={agendaLabel}
                onChange={(e) => setAgendaLabel(e.target.value)}
                placeholder="AGENDA TERDEKAT"
                className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="agenda-title"
                className="block text-[12px] font-semibold text-[#0D0D0F]"
              >
                Nama Agenda / Event
              </label>
              <input
                id="agenda-title"
                required
                value={agendaTitle}
                onChange={(e) => setAgendaTitle(e.target.value)}
                placeholder="Contoh: Seminar Nasional K3 2026"
                className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="agenda-organizer"
                className="block text-[12px] font-semibold text-[#0D0D0F]"
              >
                Penyelenggara / Departemen
              </label>
              <input
                id="agenda-organizer"
                value={agendaOrganizer}
                onChange={(e) => setAgendaOrganizer(e.target.value)}
                placeholder="Contoh: Kabinet Adyanala / Ilpres"
                className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="agenda-dateplace"
                className="block text-[12px] font-semibold text-[#0D0D0F]"
              >
                Tanggal & Lokasi
              </label>
              <input
                id="agenda-dateplace"
                value={agendaDatePlace}
                onChange={(e) => setAgendaDatePlace(e.target.value)}
                placeholder="Contoh: 05 Des 2026 · Vokasi UNAIR"
                className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="agenda-link"
              className="block text-[12px] font-semibold text-[#0D0D0F]"
            >
              Link Tujuan saat Diklik
            </label>
            <input
              id="agenda-link"
              value={agendaLink}
              onChange={(e) => setAgendaLink(e.target.value)}
              placeholder="/proker atau https://..."
              className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
            />
            <p className="mt-1 text-[11px] text-[#71717A]">
              Isi path halaman web (mis. <code>/proker</code>, <code>/oprec</code>) atau tautan pendaftaran eksternal (mis. <code>https://bit.ly/...</code>).
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E7] pt-4">
            {agendaSaved ? (
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand-primary">
                <CheckCircle size={16} weight="fill" /> Agenda Mendatang berhasil diperbarui di Beranda!
              </span>
            ) : (
              <span className="text-[12px] text-[#71717A]">
                Perubahan otomatis tersimpan & langsung tampil di Beranda.
              </span>
            )}
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-[#0D0D0F] px-5 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
            >
              Simpan Agenda
            </button>
          </div>
        </form>

        {/* Live Preview of the Hero Spotlight Glass Card */}
        <div className="flex flex-col justify-between rounded-2xl bg-[#0E0E10] p-6 text-white xl:col-span-4">
          <div>
            <p className="text-[11px] font-semibold uppercase" style={{ color: 'var(--brand-accent)' }}>
              ● PREVIEW KARTU BERANDA
            </p>
            <p className="mt-1 text-[12px] text-[#A1A1AA]">
              Tampilan kartu agenda di halaman utama:
            </p>
          </div>

          <div className="my-5 flex justify-center">
            <div className="glass-card w-full max-w-[272px] rounded-2xl p-4 text-white">
              <div className="glass-inner flex h-28 flex-col justify-between rounded-[10px] p-3">
                <span
                  className="text-[11px] font-semibold uppercase"
                  style={{ color: 'var(--brand-accent)' }}
                >
                  {agendaLabel || 'AGENDA TERDEKAT'}
                </span>
                <p className="line-clamp-2 text-[14px] font-semibold text-[#FAFAFA]">
                  {agendaTitle || 'Nama Agenda'}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-medium text-[#FAFAFA]">
                    {agendaOrganizer || branding.cabinetName}
                  </p>
                  <p className="truncate text-[11px] text-[#D4D4D8]">
                    {agendaDatePlace || 'Tanggal · Lokasi'}
                  </p>
                </div>
                <ArrowUpRight size={16} className="shrink-0 text-[#FAFAFA]" />
              </div>
            </div>
          </div>

          <p className="truncate text-[11px] text-[#71717A]">
            Tujuan klik: <span className="text-[#D4D4D8]">{agendaLink || '/proker'}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
