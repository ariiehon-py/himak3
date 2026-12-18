import { useState } from 'react';
import { ArrowUpRight, Copy, X } from '@phosphor-icons/react';
import { useApp } from '../../context/AppContext';
import { downloadExcelCsv } from '../../lib/exportCsv';
import type { ServiceTicket, TicketStatus, TicketType } from '../../types';

const TABS: { key: 'ALL' | TicketType; label: string }[] = [
  { key: 'ALL', label: 'Semua' },
  { key: 'MP', label: 'Media Partner' },
  { key: 'DES', label: 'Req Desain' },
  { key: 'JRS', label: 'Jaras' },
  { key: 'KST', label: 'Kastrat' },
  { key: 'STB', label: 'Stuban' },
];

export function AdminLayananPage() {
  const { tickets, updateTicket } = useApp();
  const [tab, setTab] = useState<'ALL' | TicketType>('ALL');
  const [selectedId, setSelectedId] = useState<string>(tickets[0]?.id ?? '');
  const [copied, setCopied] = useState(false);

  const filtered = tickets.filter((t) => tab === 'ALL' || t.type === tab);
  const selected: ServiceTicket | null =
    tickets.find((t) => t.id === selectedId) ?? filtered[0] ?? null;

  const [statusDraft, setStatusDraft] = useState<TicketStatus>(selected?.status ?? 'Diproses');
  const [noteDraft, setNoteDraft] = useState(selected?.adminNote ?? '');
  const [pjDraft, setPjDraft] = useState(selected?.pjName ?? '');
  const [savedToast, setSavedToast] = useState('');

  const selectTicket = (tk: ServiceTicket) => {
    setSelectedId(tk.id);
    setStatusDraft(tk.status);
    setNoteDraft(tk.adminNote);
    setPjDraft(tk.pjName ?? '');
    setSavedToast('');
  };

  const handleSave = () => {
    if (!selected) return;
    updateTicket(selected.id, {
      status: statusDraft,
      adminNote: noteDraft,
      pjName: pjDraft,
    });
    setSavedToast('Status tiket diperbarui & langsung tampil di halaman Cek Status ✓');
    setTimeout(() => setSavedToast(''), 3000);
  };

  const handleExportTickets = () => {
    const today = new Date().toISOString().slice(0, 10);
    const suffix = tab === 'ALL' ? 'semua' : tab.toLowerCase();
    downloadExcelCsv(
      `rekap-layanan-${suffix}-${today}.csv`,
      ['Kode Resi', 'Kategori', 'Judul', 'Pemohon', 'Instansi/Unit', 'WhatsApp', 'Target Tanggal', 'Status', 'PJ', 'Catatan Admin', 'Tautan Berkas', 'Waktu Masuk'],
      filtered.map((tk) => [
        tk.code,
        tk.type,
        tk.title,
        tk.requester,
        tk.organization,
        tk.whatsapp || '',
        tk.targetDate || '',
        tk.status,
        tk.pjName || '',
        tk.adminNote,
        tk.driveLink || tk.sopLink || '',
        tk.createdAt,
      ])
    );
  };

  return (
    <div className="grid min-h-screen xl:grid-cols-12">
      <div className="p-6 lg:p-8 xl:col-span-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-[26px] font-semibold text-[#0D0D0F]">Manajemen Layanan</h1>
            <p className="mt-1 text-[13px] text-[#52525B]">
              Kelola status tiket masuk, ubah progres, dan kirim catatan ke pemohon secara real-time.
            </p>
          </div>
          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={handleExportTickets}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-white px-4 py-2 text-[12px] font-semibold text-[#0D0D0F] transition-colors hover:bg-[#0D0D0F] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Export Excel ({filtered.length})</span>
            <ArrowUpRight size={13} />
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors ${
                tab === t.key
                  ? 'bg-[#0E0E10] text-white'
                  : 'border border-[#E4E4E7] bg-white text-[#52525B] hover:bg-[#F5F5F5]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-6 divide-y divide-[#E4E4E7] overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white">
          {filtered.length > 0 ? (
            filtered.map((tk) => {
              const active = selected?.id === tk.id;
              return (
                <button
                  key={tk.id}
                  type="button"
                  onClick={() => selectTicket(tk)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors ${
                    active ? 'bg-[#F5F5F5]' : 'hover:bg-[#F5F5F5]/60'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase text-brand-primary">
                      {tk.code} · {tk.organization}
                    </p>
                    <p className="truncate text-[14px] font-semibold text-[#0D0D0F]">{tk.title}</p>
                    <p className="text-[12px] text-[#71717A]">
                      {tk.requester} · {tk.createdAt}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#E4E4E7] bg-white px-3 py-1 text-[11px] font-semibold text-[#0D0D0F]">
                    ● {tk.status}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="px-6 py-12 text-center text-[13px] text-[#71717A]">
              Belum ada tiket layanan masuk pada kategori ini.
            </div>
          )}
        </div>
      </div>

      {/* Detail Slide-Over Drawer */}
      {selected && (
        <aside className="border-t border-[#E4E4E7] bg-[#F5F5F5] p-6 xl:col-span-4 xl:border-t-0 xl:border-l">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase text-brand-primary">
              DETAIL TIKET {selected.code}
            </span>
            <X size={16} className="text-[#A1A1AA]" />
          </div>
          <h2 className="mt-2 text-[19px] font-semibold text-[#0D0D0F]">{selected.title}</h2>

          <div className="mt-4 space-y-1.5 rounded-xl border border-[#E4E4E7] bg-white p-4 text-[12px]">
            <p><span className="text-[#71717A]">Pengaju:</span> <strong>{selected.requester}</strong></p>
            {selected.targetDate && (
              <p><span className="text-[#71717A]">Jadwal:</span> <strong>{selected.targetDate} {selected.targetTime ?? ''}</strong></p>
            )}
            {selected.instagram && (
              <p><span className="text-[#71717A]">Tag IG:</span> <strong>{selected.instagram}</strong></p>
            )}
            {selected.driveLink && (
              <a
                href={selected.driveLink}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1 font-semibold text-brand-primary hover:underline"
              >
                Buka Folder Aset Google Drive <ArrowUpRight size={13} />
              </a>
            )}
          </div>

          {selected.type === 'MP' && selected.caption && (
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(selected.caption || '');
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#0D0D0F]"
              >
                <Copy size={14} />
                <span>{copied ? 'Tersalin ✓' : 'Salin Caption'}</span>
              </button>
            </div>
          )}

          <div className="mt-5 space-y-4">
            <div>
              <label className="block text-[12px] font-semibold text-[#0D0D0F]" htmlFor="adminlayananpage-field-1">Ubah status tiket</label>
              <select id="adminlayananpage-field-1"
                value={statusDraft}
                onChange={(e) => setStatusDraft(e.target.value as TicketStatus)}
                className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] focus:border-brand-primary focus:outline-none"
              >
                <option>Antre Verifikasi</option>
                <option>Diproses</option>
                <option>Review & Revisi</option>
                <option>Selesai</option>
                <option>Ditolak</option>
              </select>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#0D0D0F]" htmlFor="adminlayananpage-field-2">PJ Pengurus</label>
              <input id="adminlayananpage-field-2"
                value={pjDraft}
                onChange={(e) => setPjDraft(e.target.value)}
                placeholder="Nama PJ desain / publikasi"
                className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#0D0D0F]" htmlFor="adminlayananpage-field-3">
                Catatan pengurus (tampil di Cek Status)
              </label>
              <textarea id="adminlayananpage-field-3"
                rows={4}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                className="mt-1.5 w-full rounded-[10px] border border-[#E4E4E7] bg-white p-3 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>

            {savedToast && <p className="text-[12px] font-medium text-brand-primary">{savedToast}</p>}

            <button
              type="button"
              onClick={handleSave}
              className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0D0D0F] py-2.5 text-[13px] font-semibold text-white hover:opacity-90"
            >
              <span>Simpan & Perbarui Status</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
