import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle, PaintBrush } from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';
import { DEPARTMENTS } from '../data/seedData';
import { MotionCard, useGsapAnimations } from '../components/MotionPrimitives';
import type { ServiceTicket } from '../types';

export function ReqDesainPage() {
  const { createTicket } = useApp();
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapAnimations(pageRef);
  const [dept, setDept] = useState('Ilpres');
  const [proker, setProker] = useState('');
  const [output, setOutput] = useState('Poster + Carousel Feeds IG');
  const [deadline, setDeadline] = useState('');
  const [brief, setBrief] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [driveLink, setDriveLink] = useState('');
  const [created, setCreated] = useState<ServiceTicket | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tk = createTicket('DES', {
      title: `${output} — ${proker}`,
      requester: `PIC Departemen ${dept}`,
      organization: `Departemen ${dept}`,
      whatsapp,
      targetDate: deadline,
      format: output,
      driveLink,
      details: {
        Departemen: dept,
        'Nama Proker': proker,
        'Jenis Output': output,
        'Brief & Copywriting': brief,
      },
    });
    setCreated(tk);
  };

  return (
    <div ref={pageRef} className="mx-auto max-w-[960px] px-6 py-16">
      <div data-gsap="hero-item">
        <p className="text-[12px] font-semibold uppercase" style={{ color: 'var(--brand-primary)' }}>
          [INTERNAL · DEPARTEMEN MEDINFO] CREATIVE DESIGN & MEDIA
        </p>
        <h1 className="mt-2 text-[38px] font-semibold text-[#0D0D0F] sm:text-[48px]">
          Request Desain Medinfo.
        </h1>
        <p className="mt-2 text-[15px] text-[#52525B]">
          Formulir pengajuan publikasi visual, poster, feeds Instagram, sertifikat, dan dokumentasi video untuk seluruh departemen.
        </p>
      </div>

      <MotionCard hoverLift={-2} className="mt-8 rounded-2xl bg-[#0E0E10] p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase"
            style={{ color: 'var(--brand-accent)' }}
          >
            <PaintBrush size={15} />
            KETENTUAN WAKTU · MINIMAL H-7 SEBELUM TANGGAL TAYANG
          </span>
          <span className="text-[11px] text-[#A1A1AA]">SOP MEDINFO · KABINET ADYANALA</span>
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-[#A1A1AA]">
          • Pengajuan kurang dari H-7 berisiko masuk antrean prioritas rendah. • Wajib menyiapkan copywriting final dan tautan Google Drive aset (logo, foto narasumber, referensi visual) yang terbuka untuk publik.
        </p>
      </MotionCard>

      {created ? (
        <div className="mt-8 rounded-[20px] bg-[#0E0E10] p-8 text-white">
          <div className="flex items-center gap-2 text-brand-accent">
            <CheckCircle size={22} weight="fill" />
            <span className="text-[12px] font-semibold uppercase">Request Desain Masuk Antrean</span>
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
            <button
              type="button"
              onClick={() => setCreated(null)}
              className="cursor-pointer rounded-full border border-[#27272A] px-5 py-2.5 text-[13px] text-[#D4D4D8]"
            >
              Buat Request Baru
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-[20px] border border-[#E4E4E7] bg-white p-7 sm:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="reqdesainpage-field-1">Departemen Pengaju</label>
              <select id="reqdesainpage-field-1"
                value={dept}
                onChange={(e) => setDept(e.target.value)}
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d.key} value={d.key}>{d.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="reqdesainpage-field-2">Nama Program Kerja / Agenda</label>
              <input id="reqdesainpage-field-2"
                required
                value={proker}
                onChange={(e) => setProker(e.target.value)}
                placeholder="Contoh: Seminar Nasional K3 2026"
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="reqdesainpage-field-3">Jenis Output Desain</label>
              <select id="reqdesainpage-field-3"
                value={output}
                onChange={(e) => setOutput(e.target.value)}
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              >
                <option>Poster + Carousel Feeds IG</option>
                <option>IG Story / Twibbon</option>
                <option>Sertifikat / Banner / Backdrop</option>
                <option>Video Reels / After Movie</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="reqdesainpage-field-4">Deadline Tayang (Min. H-7)</label>
              <input id="reqdesainpage-field-4"
                required
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="reqdesainpage-field-5">Brief & Copywriting Final</label>
            <textarea id="reqdesainpage-field-5"
              required
              rows={4}
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Tuliskan teks judul, tanggal, pembicara, warna/nuansa, dan catatan khusus desain..."
              className="mt-2 w-full rounded-[10px] border border-[#E4E4E7] p-4 text-[13px] focus:border-brand-primary focus:outline-none"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="reqdesainpage-field-6">No. WhatsApp PIC</label>
              <input id="reqdesainpage-field-6"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="reqdesainpage-field-7">Link Google Drive Aset</label>
              <input id="reqdesainpage-field-7"
                required
                value={driveLink}
                onChange={(e) => setDriveLink(e.target.value)}
                placeholder="https://drive.google.com/drive/folders/..."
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
              <span>Kirim Request Desain</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
