import { useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle, LockKey } from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';
import { DEPARTMENTS } from '../data/seedData';
import { MotionCard, useGsapAnimations } from '../components/MotionPrimitives';
import type { DepartmentKey } from '../types';

export function OprecPage() {
  const { branding, submitOprec } = useApp();
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapAnimations(pageRef);
  const [name, setName] = useState('');
  const [nim, setNim] = useState('');
  const [angkatan, setAngkatan] = useState('2025');
  const [whatsapp, setWhatsapp] = useState('');
  const [pilihan1, setPilihan1] = useState<DepartmentKey>('Medinfo');
  const [pilihan2, setPilihan2] = useState<DepartmentKey>('Ilpres');
  const [cvLink, setCvLink] = useState('');
  const [motivation, setMotivation] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitOprec({ name, nim, angkatan, whatsapp, pilihan1, pilihan2, cvLink, motivation });
    setDone(true);
  };

  return (
    <div ref={pageRef} className="mx-auto max-w-[960px] px-6 py-16">
      <div data-gsap="hero-item">
        <p className="text-[12px] font-semibold uppercase" style={{ color: 'var(--brand-primary)' }}>
          [INTERNAL · PSDM] OPEN RECRUITMENT PENGURUS
        </p>
        <h1 className="mt-2 text-[38px] font-semibold text-[#0D0D0F] sm:text-[48px]">
          Portal Oprec HIMA K3.
        </h1>
        <p className="mt-2 text-[15px] text-[#52525B]">
          Bergabung bersama {branding.cabinetName} untuk berkontribusi nyata di Program Studi D-IV K3 UNAIR.
        </p>
      </div>

      {!branding.oprecOpen ? (
        <MotionCard hoverLift={0} className="mt-10 rounded-[20px] bg-[#0E0E10] p-10 text-center text-white">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#161618] text-brand-accent">
            <LockKey size={22} />
          </div>
          <h2 className="mt-4 text-[26px] font-semibold">Portal Oprec Sedang Ditutup</h2>
          <p className="mx-auto mt-2 max-w-md text-[14px] text-[#A1A1AA]">
            Pendaftaran pengurus baru HIMA K3 UNAIR belum dibuka saat ini. Pantau informasi resmi di Instagram @himak3unair.
          </p>
        </MotionCard>
      ) : done ? (
        <div className="mt-10 rounded-[20px] bg-[#0E0E10] p-8 text-white">
          <div className="flex items-center gap-2 text-brand-accent">
            <CheckCircle size={22} weight="fill" />
            <span className="text-[12px] font-semibold uppercase">Pendaftaran Diterima</span>
          </div>
          <h2 className="mt-3 text-[26px] font-semibold">Terima kasih, {name}!</h2>
          <p className="mt-2 text-[14px] text-[#A1A1AA]">
            Berkas pendaftaranmu telah diterima oleh Departemen PSDM. Informasi jadwal wawancara akan dikirimkan melalui WhatsApp.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-[20px] border border-[#E4E4E7] bg-white p-7 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#0E0E10] px-5 py-3.5 text-white">
            <span className="text-[12px] font-semibold" style={{ color: 'var(--brand-accent)' }}>
              ● PORTAL OPREC DIBUKA
            </span>
            <span className="text-[12px] text-[#A1A1AA]">Batas akhir: {branding.oprecDeadline}</span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="oprecpage-field-1">Nama Lengkap</label>
              <input id="oprecpage-field-1"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap sesuai KTM"
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="oprecpage-field-2">NIM</label>
              <input id="oprecpage-field-2"
                required
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                placeholder="4132510xxxx"
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="oprecpage-field-3">Angkatan</label>
              <select id="oprecpage-field-3"
                value={angkatan}
                onChange={(e) => setAngkatan(e.target.value)}
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              >
                <option>2026</option>
                <option>2025</option>
                <option>2024</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="oprecpage-field-4">No. WhatsApp Aktif</label>
              <input id="oprecpage-field-4"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="oprecpage-field-5">Pilihan Departemen 1</label>
              <select id="oprecpage-field-5"
                value={pilihan1}
                onChange={(e) => setPilihan1(e.target.value as DepartmentKey)}
                className="mt-2 h-11 w-full rounded-[10px] border border-brand-primary bg-white px-4 text-[13px] focus:outline-none"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d.key} value={d.key}>{d.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="oprecpage-field-6">Pilihan Departemen 2</label>
              <select id="oprecpage-field-6"
                value={pilihan2}
                onChange={(e) => setPilihan2(e.target.value as DepartmentKey)}
                className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] focus:border-brand-primary focus:outline-none"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d.key} value={d.key}>{d.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="oprecpage-field-7">Link Google Drive Berkas (CV, KTM, Portofolio)</label>
            <input id="oprecpage-field-7"
              required
              value={cvLink}
              onChange={(e) => setCvLink(e.target.value)}
              placeholder="https://drive.google.com/..."
              className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="oprecpage-field-8">Motivasi Bergabung</label>
            <textarea id="oprecpage-field-8"
              required
              rows={3}
              value={motivation}
              onChange={(e) => setMotivation(e.target.value)}
              placeholder="Ceritakan singkat motivasi dan kontribusi yang ingin kamu berikan..."
              className="mt-2 w-full rounded-[10px] border border-[#E4E4E7] p-4 text-[13px] focus:border-brand-primary focus:outline-none"
            />
          </div>

          <div className="flex justify-end border-t border-[#E4E4E7] pt-5">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0D0D0F] px-6 py-2.5 text-[13px] font-semibold text-white hover:opacity-90"
            >
              <span>Kirim Pendaftaran Oprec</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
