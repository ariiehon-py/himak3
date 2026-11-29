import { useState } from 'react';
import { CheckCircle } from '@phosphor-icons/react';
import { useApp } from '../../context/AppContext';

export function AdminBrandingPage() {
  const { branding, updateBranding } = useApp();
  const [cabinetName, setCabinetName] = useState(branding.cabinetName);
  const [shortCabinet, setShortCabinet] = useState(branding.shortCabinet);
  const [period, setPeriod] = useState(branding.period);
  const [primaryColor, setPrimaryColor] = useState(branding.primaryColor);
  const [accentColor, setAccentColor] = useState(branding.accentColor);
  const [tagline, setTagline] = useState(branding.tagline);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBranding({ cabinetName, shortCabinet, period, primaryColor, accentColor, tagline });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-6 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#0D0D0F]">Global Settings & Dynamic Branding</h1>
          <p className="mt-1 text-[13px] text-[#52525B]">
            Ubah nama kabinet, warna aksen primer, dan identitas global saat pergantian periode tanpa ubah kode.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-12">
        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-2xl border border-[#E4E4E7] bg-white p-6 xl:col-span-7"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[12px] font-semibold text-[#0D0D0F]" htmlFor="adminbrandingpage-field-1">Nama Kabinet Lengkap</label>
              <input id="adminbrandingpage-field-1"
                value={cabinetName}
                onChange={(e) => setCabinetName(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#0D0D0F]" htmlFor="adminbrandingpage-field-2">Periode Kepengurusan</label>
              <input id="adminbrandingpage-field-2"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-[12px] font-semibold text-[#0D0D0F]" htmlFor="adminbrandingpage-field-3">Label Navbar</label>
              <input id="adminbrandingpage-field-3"
                value={shortCabinet}
                onChange={(e) => setShortCabinet(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#0D0D0F]" htmlFor="adminbrandingpage-field-4">Brand Primary</label>
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="h-10 w-12 cursor-pointer rounded border border-[#E4E4E7]"
                />
                <input
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="h-10 flex-1 rounded-[10px] border border-[#E4E4E7] px-3 text-[12px]"
                />
              </div>
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#0D0D0F]">Brand Accent (Dark)</label>
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="h-10 w-12 cursor-pointer rounded border border-[#E4E4E7]"
                />
                <input
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="h-10 flex-1 rounded-[10px] border border-[#E4E4E7] px-3 text-[12px]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-[#0D0D0F]">Tagline Hero Beranda</label>
            <textarea id="adminbrandingpage-field-4"
              rows={3}
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="mt-1.5 w-full rounded-[10px] border border-[#E4E4E7] p-3 text-[13px] focus:border-brand-primary focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between border-t border-[#E4E4E7] pt-4">
            {saved ? (
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand-primary">
                <CheckCircle size={16} weight="fill" /> Tema global berhasil diterapkan!
              </span>
            ) : (
              <span className="text-[12px] text-[#71717A]">
                Perubahan langsung aktif di seluruh halaman web.
              </span>
            )}
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-[#0D0D0F] px-5 py-2.5 text-[13px] font-semibold text-white hover:opacity-90"
            >
              Simpan Perubahan
            </button>
          </div>
        </form>

        {/* Live Mini-Preview */}
        <div className="rounded-2xl bg-[#0E0E10] p-6 text-white xl:col-span-5">
          <p className="text-[11px] font-semibold uppercase" style={{ color: accentColor }}>
            ● LIVE MINI-PREVIEW
          </p>
          <div className="mt-4 rounded-xl border border-[#27272A] bg-white p-5 text-[#0D0D0F]">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: primaryColor }} />
              <span className="text-[13px] font-semibold">HIMA K3</span>
              <span className="text-[11px] text-[#A1A1AA]">/ {shortCabinet}</span>
            </div>
            <h3 className="mt-4 text-[26px] font-semibold">{cabinetName}</h3>
            <p className="mt-1.5 text-[12px] leading-relaxed text-[#52525B]">{tagline}</p>
            <span
              className="mt-4 inline-block rounded-full px-4 py-1.5 text-[11px] font-semibold text-white"
              style={{ backgroundColor: primaryColor }}
            >
              Aksen Primer Aktif
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
