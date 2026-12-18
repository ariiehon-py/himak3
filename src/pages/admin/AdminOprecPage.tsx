import { ArrowUpRight } from '@phosphor-icons/react';
import { useApp } from '../../context/AppContext';
import { downloadExcelCsv } from '../../lib/exportCsv';
import type { OprecApplicant } from '../../types';

export function AdminOprecPage() {
  const { branding, updateBranding, oprecApplicants, updateOprecStatus, adminUsers } = useApp();

  const handleExportOprec = () => {
    const today = new Date().toISOString().slice(0, 10);
    downloadExcelCsv(
      `rekap-oprec-himak3-${today}.csv`,
      ['Nama', 'NIM', 'Angkatan', 'WhatsApp', 'Pilihan 1', 'Pilihan 2', 'Link Berkas', 'Motivasi', 'Status', 'Waktu Daftar'],
      oprecApplicants.map((a) => [
        a.name,
        a.nim,
        a.angkatan,
        a.whatsapp,
        a.pilihan1,
        a.pilihan2,
        a.cvLink,
        a.motivation,
        a.status,
        a.createdAt,
      ])
    );
  };

  return (
    <div className="space-y-8 p-6 lg:p-10">
      <div>
        <h1 className="text-[28px] font-semibold text-[#0D0D0F]">Manajemen Oprec & Users RBAC</h1>
        <p className="mt-1 text-[13px] text-[#52525B]">
          Buka/tutup Portal Oprec secara real-time, tinjau pendaftar, dan kelola hak akses pengurus admin.
        </p>
      </div>

      {/* Oprec Toggle Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0E0E10] p-6 text-white">
        <div>
          <p className="text-[11px] font-semibold uppercase" style={{ color: 'var(--brand-accent)' }}>
            KONTROL PORTAL OPREC (/internal/oprec)
          </p>
          <h2 className="mt-1 text-[20px] font-semibold">
            Status Saat Ini: {branding.oprecOpen ? 'Portal Oprec Dibuka' : 'Portal Oprec Ditutup'}
          </h2>
          <p className="text-[12px] text-[#A1A1AA]">Batas waktu: {branding.oprecDeadline}</p>
        </div>
        <button
          type="button"
          onClick={() => updateBranding({ oprecOpen: !branding.oprecOpen })}
          className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[#0D0D0F] hover:opacity-90"
        >
          {branding.oprecOpen ? 'Tutup Portal Oprec' : 'Buka Portal Oprec'}
        </button>
      </div>

      {/* Applicants */}
      <div className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] bg-[#F5F5F5] px-6 py-3.5">
          <span className="text-[13px] font-semibold text-[#0D0D0F]">
            Daftar Pendaftar Oprec ({oprecApplicants.length})
          </span>
          <button
            type="button"
            disabled={oprecApplicants.length === 0}
            onClick={handleExportOprec}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#0D0D0F] hover:bg-[#0D0D0F] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Export Excel (.csv)</span>
            <ArrowUpRight size={13} />
          </button>
        </div>
        <div className="divide-y divide-[#E4E4E7]">
          {oprecApplicants.length > 0 ? (
            oprecApplicants.map((a) => (
              <div key={a.id} className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
                <div>
                  <p className="text-[14px] font-semibold text-[#0D0D0F]">
                    {a.name} <span className="font-normal text-[#71717A]">({a.nim} · Angkatan {a.angkatan})</span>
                  </p>
                  <p className="text-[12px] text-[#52525B]">
                    Pilihan 1: <strong>{a.pilihan1}</strong> · Pilihan 2: <strong>{a.pilihan2}</strong> · WA: {a.whatsapp}
                  </p>
                </div>
                <select
                  value={a.status}
                  onChange={(e) => updateOprecStatus(a.id, e.target.value as OprecApplicant['status'])}
                  className="h-9 rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-3 text-[12px] font-semibold text-[#0D0D0F]"
                >
                  <option>Menunggu</option>
                  <option>Lolos Berkas</option>
                  <option>Diterima</option>
                </select>
              </div>
            ))
          ) : (
            <div className="px-6 py-10 text-center text-[13px] text-[#71717A]">
              Belum ada pendaftar Oprec yang masuk.
            </div>
          )}
        </div>
      </div>

      {/* RBAC Users */}
      <div className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white">
        <div className="border-b border-[#E4E4E7] bg-[#F5F5F5] px-6 py-3.5 text-[13px] font-semibold text-[#0D0D0F]">
          Manajemen Akun Admin (RBAC)
        </div>
        <div className="divide-y divide-[#E4E4E7]">
          {adminUsers.map((u) => (
            <div key={u.id} className="flex items-center justify-between gap-4 px-6 py-3.5">
              <div>
                <p className="text-[14px] font-semibold text-[#0D0D0F]">{u.name}</p>
                <p className="text-[12px] text-[#71717A]">{u.email}</p>
              </div>
              <span className="rounded-full bg-[#F5F5F5] px-3 py-1 text-[11px] font-semibold text-[#0D0D0F]">
                {u.role} · {u.dept}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
