import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle, FolderOpen, UploadSimple } from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';
import { SOP_MEDPART_URL } from '../data/seedData';
import { MotionCard, useGsapAnimations } from '../components/MotionPrimitives';
import type { ServiceTicket } from '../types';

export function MedpartPage() {
  const { createTicket } = useApp();
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapAnimations(pageRef);
  const [eventName, setEventName] = useState('');
  const [organization, setOrganization] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [targetTime, setTargetTime] = useState('16.00 WIB');
  const [format, setFormat] = useState('IG Feed + IG Story');
  const [instagram, setInstagram] = useState('');
  const [picName, setPicName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [sopLink, setSopLink] = useState('');
  const [caption, setCaption] = useState('');
  const [posterDataUrl, setPosterDataUrl] = useState<string>('');
  const [posterFileName, setPosterFileName] = useState('');
  const [created, setCreated] = useState<ServiceTicket | null>(null);

  const handlePosterFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPosterFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPosterDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const igClean = instagram.trim()
      ? instagram.trim().startsWith('@')
        ? instagram.trim()
        : `@${instagram.trim()}`
      : '@himak3unair';

    const tk = createTicket('MP', {
      title: eventName,
      requester: `${picName} · ${organization}`,
      organization,
      whatsapp,
      instagram: igClean,
      targetDate,
      targetTime,
      format,
      sopLink,
      driveLink: sopLink,
      posterDataUrl: posterDataUrl || undefined,
      caption,
      details: {
        'Paket Publikasi': format,
        'Tag Instagram': igClean,
        'Jam Tayang': targetTime,
      },
    });
    setCreated(tk);
  };

  return (
    <div ref={pageRef} className="mx-auto max-w-[960px] px-6 py-16">
      <div data-gsap="hero-item">
        <p className="text-[12px] font-semibold uppercase" style={{ color: 'var(--brand-primary)' }}>
          [EKSTERNAL · DEPARTEMEN MEDINFO]
        </p>
        <h1 className="mt-2 text-[38px] font-semibold text-[#0D0D0F] sm:text-[48px]">
          Pengajuan Media Partner.
        </h1>
        <p className="mt-2 text-[15px] text-[#52525B]">
          Layanan publikasi kerja sama media partner HIMA K3 UNAIR
        </p>
      </div>

      <MotionCard hoverLift={-2} className="mt-8 rounded-2xl bg-[#0E0E10] p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase"
            style={{ color: 'var(--brand-accent)' }}
          >
            SOP & SYARAT KETENTUAN MEDIA PARTNER
          </span>
          <a
            href={SOP_MEDPART_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#161618] px-3.5 py-1.5 text-[11px] font-semibold text-white hover:border-brand-accent"
          >
            <FolderOpen size={14} />
            <span>Buka Folder SOP & Logo</span>
          </a>
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-[#A1A1AA]">
          1. Pengajuan wajib dikirim maksimal H-7 sebelum tanggal tayang. 2. Cantumkan logo resmi HIMA K3 UNAIR pada poster HD. 3. Unggah poster HD beserta caption lengkap pada formulir di bawah ini.
        </p>
      </MotionCard>

      {created ? (
        <div className="mt-8 rounded-[20px] bg-[#0E0E10] p-8 text-white">
          <div className="flex items-center gap-2 text-brand-accent">
            <CheckCircle size={22} weight="fill" />
            <span className="text-[12px] font-semibold uppercase">Pengajuan Media Partner Terkirim</span>
          </div>
          <h3 className="mt-3 text-[26px] font-semibold">
            Kode Resi: <span style={{ color: 'var(--brand-accent)' }}>{created.code}</span>
          </h3>
          <p className="mt-2 text-[14px] text-[#A1A1AA]">
            Poster & caption Anda otomatis masuk ke antrean
          </p>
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
              Ajukan Event Lain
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
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="medpartpage-field-1">Nama kegiatan / event</label>
              <input id="medpartpage-field-1"
                required
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                placeholder="Contoh: National Safety Competition 2026"
                className="mt-2 h-11 w-full rounded-[10px] border border-brand-primary px-4 text-[13px] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="medpartpage-field-2">Instansi / Ormawa penyelenggara</label>
              <input id="medpartpage-field-2"
                required
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Contoh: HIMA K3 Universitas Airlangga / BEM Vokasi"
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="medpartpage-field-3">Tanggal tayang (min. H-7)</label>
              <input id="medpartpage-field-3"
                required
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="medpartpage-field-4">Jam tayang</label>
              <select id="medpartpage-field-4"
                value={targetTime}
                onChange={(e) => setTargetTime(e.target.value)}
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              >
                <option>10.00 WIB</option>
                <option>16.00 WIB</option>
                <option>18.00 WIB</option>
                <option>19.00 WIB</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="medpartpage-field-5">Format publikasi</label>
              <select id="medpartpage-field-5"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              >
                <option>IG Feed + IG Story</option>
              </select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="medpartpage-field-6">Nama PIC</label>
              <input id="medpartpage-field-6"
                required
                value={picName}
                onChange={(e) => setPicName(e.target.value)}
                placeholder="Nama panitia"
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="medpartpage-field-7">No. WhatsApp PIC</label>
              <input id="medpartpage-field-7"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="medpartpage-field-8">Akun Instagram untuk di-tag</label>
              <input id="medpartpage-field-8"
                required
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                placeholder="@akun_event"
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="medpartpage-field-9">
              Link Google Drive Bukti SOP & Materi Pendukung
            </label>
            <input id="medpartpage-field-9"
              required
              value={sopLink}
              onChange={(e) => setSopLink(e.target.value)}
              placeholder="https://drive.google.com/drive/folders/..."
              className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="block text-[13px] font-medium text-[#0D0D0F]">
                Upload poster HD
              </p>
              <label className="mt-2 flex min-h-[108px] cursor-pointer flex-col items-center justify-center rounded-[10px] border border-dashed border-brand-primary bg-[#F5F5F5] p-4 text-center transition-colors hover:bg-white">
                <UploadSimple size={20} className="text-brand-primary" />
                <span className="mt-1.5 text-[12px] font-medium text-brand-primary">
                  {posterFileName || 'Pilih file PNG / JPG HD (Poster Event)'}
                </span>
                <input type="file" accept="image/*" onChange={handlePosterFile} className="hidden" />
              </label>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="medpartpage-field-10">
                Caption lengkap
              </label>
              <textarea id="medpartpage-field-10"
                required
                rows={4}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Tuliskan caption lengkap + hashtag & @tag Instagram untuk disalin Medinfo..."
                className="mt-2 w-full rounded-[10px] border border-[#E4E4E7] p-3.5 text-[13px] focus:border-brand-primary focus:outline-none"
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
              <span>Ajukan Media Partner</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
