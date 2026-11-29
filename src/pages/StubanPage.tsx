import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle, Handshake } from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';
import { MotionCard, useGsapAnimations } from '../components/MotionPrimitives';
import type { ServiceTicket } from '../types';

export function StubanPage() {
  const { createTicket } = useApp();
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapAnimations(pageRef);
  const [org, setOrg] = useState('');
  const [univ, setUniv] = useState('');
  const [format, setFormat] = useState('Offline · Kampus B UNAIR');
  const [date, setDate] = useState('');
  const [delegasi, setDelegasi] = useState('40');
  const [whatsapp, setWhatsapp] = useState('');
  const [suratLink, setSuratLink] = useState('');
  const [created, setCreated] = useState<ServiceTicket | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tk = createTicket('STB', {
      title: `Kunjungan WRP ${org} ${univ}`,
      requester: org,
      organization: univ,
      whatsapp,
      targetDate: date,
      format: `${format} (${delegasi} Delegasi)`,
      driveLink: suratLink,
      details: {
        Organisasi: org,
        Universitas: univ,
        Delegasi: `${delegasi} Orang`,
        Format: format,
      },
    });
    setCreated(tk);
  };

  return (
    <div ref={pageRef} className="mx-auto max-w-[960px] px-6 py-16">
      <div data-gsap="hero-item">
        <p className="text-[12px] font-semibold uppercase" style={{ color: 'var(--brand-primary)' }}>
          [EKSTERNAL · HUBLU JAREKS] WORK RELATION PROGRAM (WRP)
        </p>
        <h1 className="mt-2 text-[38px] font-semibold text-[#0D0D0F] sm:text-[48px]">
          Pengajuan Studi Banding.
        </h1>
        <p className="mt-2 text-[15px] text-[#52525B]">
          Wadah kolaborasi, pertukaran wawasan organisasi, dan kunjungan resmi antara HIMA K3 UNAIR dengan himpunan mahasiswa lintas universitas.
        </p>
      </div>

      <MotionCard hoverLift={-2} className="mt-8 rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-6">
        <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0D0D0F]">
          <Handshake size={18} className="text-brand-primary" />
          <span>Ketentuan Studi Banding & Kunjungan Resmi (Minimal H-14)</span>
        </div>
        <p className="mt-2 text-[13px] leading-relaxed text-[#52525B]">
          1. Pengajuan minimal H-14 sebelum usulan tanggal kunjungan (offline di Kampus B UNAIR atau online via Zoom). 2. Wajib melampirkan tautan surat permohonan resmi organisasi.
        </p>
      </MotionCard>

      {created ? (
        <div className="mt-8 rounded-[20px] bg-[#0E0E10] p-8 text-white">
          <div className="flex items-center gap-2 text-brand-accent">
            <CheckCircle size={22} weight="fill" />
            <span className="text-[12px] font-semibold uppercase">Pengajuan Studi Banding Diterima</span>
          </div>
          <h3 className="mt-3 text-[26px] font-semibold">
            Kode Resi: <span style={{ color: 'var(--brand-accent)' }}>{created.code}</span>
          </h3>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={`/cek-status?code=${encodeURIComponent(created.code)}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[#0D0D0F]"
            >
              <span>Lacak Status Tiket</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-[20px] border border-[#E4E4E7] bg-white p-7 sm:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="stubanpage-field-1">Nama Organisasi / Himpunan</label>
              <input id="stubanpage-field-1"
                required
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder="Contoh: HIMATETA / HIMA K3"
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="stubanpage-field-2">Asal Universitas</label>
              <input id="stubanpage-field-2"
                required
                value={univ}
                onChange={(e) => setUniv(e.target.value)}
                placeholder="Contoh: Universitas Brawijaya"
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="stubanpage-field-3">Format Kunjungan</label>
              <select id="stubanpage-field-3"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              >
                <option>Offline · Kampus B UNAIR</option>
                <option>Online · Zoom Meeting</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="stubanpage-field-4">Usulan Tanggal</label>
              <input id="stubanpage-field-4"
                required
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="stubanpage-field-5">Estimasi Delegasi</label>
              <input id="stubanpage-field-5"
                required
                type="number"
                value={delegasi}
                onChange={(e) => setDelegasi(e.target.value)}
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="stubanpage-field-6">No. WhatsApp PIC</label>
              <input id="stubanpage-field-6"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="stubanpage-field-7">Link Surat Permohonan (Drive PDF)</label>
              <input id="stubanpage-field-7"
                required
                value={suratLink}
                onChange={(e) => setSuratLink(e.target.value)}
                placeholder="https://drive.google.com/..."
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4E7] pt-5">
            <p className="text-[12px] text-[#52525B]">
              Kode resi pelacakan akan diterbitkan setelah pengajuan dikirim.
            </p>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0D0D0F] px-6 py-2.5 text-[13px] font-semibold text-white hover:opacity-90"
            >
              <span>Ajukan Studi Banding</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
