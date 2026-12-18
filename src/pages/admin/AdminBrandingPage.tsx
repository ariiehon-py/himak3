import { useState } from 'react';
import { CheckCircle, UploadSimple } from '@phosphor-icons/react';
import { useApp } from '../../context/AppContext';

function compressAvatarToDataUrl(file: File, maxSize = 480, quality = 0.84): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file'));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error('Format gambar tidak valid'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function AdminBrandingPage() {
  const { branding, updateBranding } = useApp();
  const [cabinetName, setCabinetName] = useState(branding.cabinetName);
  const [shortCabinet, setShortCabinet] = useState(branding.shortCabinet);
  const [period, setPeriod] = useState(branding.period);
  const [primaryColor, setPrimaryColor] = useState(branding.primaryColor);
  const [accentColor, setAccentColor] = useState(branding.accentColor);
  const [tagline, setTagline] = useState(branding.tagline);

  // Sambutan & Foto Pimpinan (Kahima & Wakahima)
  const [kahimaName, setKahimaName] = useState(branding.kahimaName || 'Gustyas Fahmi');
  const [kahimaRole, setKahimaRole] = useState(
    branding.kahimaRole || 'Ketua Himpunan · HIMA K3 UNAIR'
  );
  const [kahimaQuote, setKahimaQuote] = useState(
    branding.kahimaQuote ||
      'HIMA K3 bukan sekadar tempat menjalankan program kerja, melainkan rumah tumbuh bersama — tempat mahasiswa K3 bebas menyuarakan gagasan dan memberi dampak nyata bagi masyarakat.'
  );
  const [kahimaPhotoUrl, setKahimaPhotoUrl] = useState(branding.kahimaPhotoUrl || '');

  const [wakahimaName, setWakahimaName] = useState(branding.wakahimaName || 'Kisa Audrey');
  const [wakahimaRole, setWakahimaRole] = useState(
    branding.wakahimaRole || 'Wakil Ketua Himpunan · HIMA K3 UNAIR'
  );
  const [wakahimaQuote, setWakahimaQuote] = useState(
    branding.wakahimaQuote ||
      'Sinergi antardepartemen, keterbukaan layanan digital, dan semangat kolaborasi menjadi kunci agar setiap langkah Kabinet Adyanala terasa dekat dan relevan bagi seluruh mahasiswa.'
  );
  const [wakahimaPhotoUrl, setWakahimaPhotoUrl] = useState(branding.wakahimaPhotoUrl || '');

  const [saved, setSaved] = useState(false);

  const handlePhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressAvatarToDataUrl(file);
      setter(dataUrl);
    } catch {
      // ignore invalid file
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBranding({
      cabinetName,
      shortCabinet,
      period,
      primaryColor,
      accentColor,
      tagline,
      kahimaName: kahimaName.trim(),
      kahimaRole: kahimaRole.trim(),
      kahimaQuote: kahimaQuote.trim(),
      kahimaPhotoUrl: kahimaPhotoUrl.trim(),
      wakahimaName: wakahimaName.trim(),
      wakahimaRole: wakahimaRole.trim(),
      wakahimaQuote: wakahimaQuote.trim(),
      wakahimaPhotoUrl: wakahimaPhotoUrl.trim(),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-6 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#0D0D0F]">
            Global Settings & Dynamic Branding
          </h1>
          <p className="mt-1 text-[13px] text-[#52525B]">
            Ubah nama kabinet, warna aksen primer, sambutan & foto Kahima/Wakahima, serta identitas
            global tanpa ubah kode.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-12">
        <form
          onSubmit={handleSave}
          className="space-y-6 rounded-2xl border border-[#E4E4E7] bg-white p-6 xl:col-span-7"
        >
          {/* Identitas Kabinet */}
          <div className="space-y-4">
            <h2 className="text-[14px] font-semibold text-[#0D0D0F]">Identitas & Warna Kabinet</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  className="block text-[12px] font-semibold text-[#0D0D0F]"
                  htmlFor="adminbrandingpage-field-1"
                >
                  Nama Kabinet Lengkap
                </label>
                <input
                  id="adminbrandingpage-field-1"
                  value={cabinetName}
                  onChange={(e) => setCabinetName(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>
              <div>
                <label
                  className="block text-[12px] font-semibold text-[#0D0D0F]"
                  htmlFor="adminbrandingpage-field-2"
                >
                  Periode Kepengurusan
                </label>
                <input
                  id="adminbrandingpage-field-2"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label
                  className="block text-[12px] font-semibold text-[#0D0D0F]"
                  htmlFor="adminbrandingpage-field-3"
                >
                  Label Navbar
                </label>
                <input
                  id="adminbrandingpage-field-3"
                  value={shortCabinet}
                  onChange={(e) => setShortCabinet(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>
              <div>
                <label
                  className="block text-[12px] font-semibold text-[#0D0D0F]"
                  htmlFor="adminbrandingpage-field-4"
                >
                  Brand Primary
                </label>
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
                <label className="block text-[12px] font-semibold text-[#0D0D0F]">
                  Brand Accent (Dark)
                </label>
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
              <label className="block text-[12px] font-semibold text-[#0D0D0F]">
                Tagline Hero Beranda
              </label>
              <textarea
                rows={2}
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="mt-1.5 w-full rounded-[10px] border border-[#E4E4E7] p-3 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          {/* Sambutan & Foto Kahima */}
          <div className="space-y-4 border-t border-[#E4E4E7] pt-5">
            <h2 className="text-[14px] font-semibold text-[#0D0D0F]">
              Sambutan & Foto Ketua Himpunan (Kahima)
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[12px] font-semibold text-[#0D0D0F]">Nama Kahima</label>
                <input
                  value={kahimaName}
                  onChange={(e) => setKahimaName(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#0D0D0F]">Jabatan</label>
                <input
                  value={kahimaRole}
                  onChange={(e) => setKahimaRole(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#0D0D0F]">
                Foto Kahima (Upload atau URL)
              </label>
              <div className="mt-1.5 flex items-center gap-2.5">
                {kahimaPhotoUrl ? (
                  <img
                    src={kahimaPhotoUrl}
                    alt={kahimaName}
                    className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-[#E4E4E7]"
                  />
                ) : (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0D0D0F] text-[11px] font-semibold text-white">
                    KH
                  </span>
                )}
                <input
                  value={
                    kahimaPhotoUrl.startsWith('data:')
                      ? '(Foto terupload dari perangkat)'
                      : kahimaPhotoUrl
                  }
                  onChange={(e) => setKahimaPhotoUrl(e.target.value)}
                  placeholder="https://... atau klik Upload"
                  className="h-10 flex-1 rounded-[10px] border border-[#E4E4E7] px-3 text-[12px] focus:border-brand-primary focus:outline-none"
                />
                <label className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#E4E4E7] bg-[#F5F5F5] px-3 text-[12px] font-semibold text-[#0D0D0F] hover:bg-[#E4E4E7]/60">
                  <UploadSimple size={14} />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoUpload(e, setKahimaPhotoUrl)}
                    className="hidden"
                  />
                </label>
                {kahimaPhotoUrl && (
                  <button
                    type="button"
                    onClick={() => setKahimaPhotoUrl('')}
                    className="h-10 cursor-pointer rounded-[10px] border border-[#E4E4E7] px-2.5 text-[12px] font-medium text-red-600 hover:bg-red-50"
                  >
                    Hapus
                  </button>
                )}
              </div>
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#0D0D0F]">
                Kata-kata / Sambutan Kahima
              </label>
              <textarea
                rows={3}
                value={kahimaQuote}
                onChange={(e) => setKahimaQuote(e.target.value)}
                className="mt-1.5 w-full rounded-[10px] border border-[#E4E4E7] p-3 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          {/* Sambutan & Foto Wakahima */}
          <div className="space-y-4 border-t border-[#E4E4E7] pt-5">
            <h2 className="text-[14px] font-semibold text-[#0D0D0F]">
              Sambutan & Foto Wakil Ketua Himpunan (Wakahima)
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[12px] font-semibold text-[#0D0D0F]">
                  Nama Wakahima
                </label>
                <input
                  value={wakahimaName}
                  onChange={(e) => setWakahimaName(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#0D0D0F]">Jabatan</label>
                <input
                  value={wakahimaRole}
                  onChange={(e) => setWakahimaRole(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#0D0D0F]">
                Foto Wakahima (Upload atau URL)
              </label>
              <div className="mt-1.5 flex items-center gap-2.5">
                {wakahimaPhotoUrl ? (
                  <img
                    src={wakahimaPhotoUrl}
                    alt={wakahimaName}
                    className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-[#E4E4E7]"
                  />
                ) : (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#52525B] text-[11px] font-semibold text-white">
                    WK
                  </span>
                )}
                <input
                  value={
                    wakahimaPhotoUrl.startsWith('data:')
                      ? '(Foto terupload dari perangkat)'
                      : wakahimaPhotoUrl
                  }
                  onChange={(e) => setWakahimaPhotoUrl(e.target.value)}
                  placeholder="https://... atau klik Upload"
                  className="h-10 flex-1 rounded-[10px] border border-[#E4E4E7] px-3 text-[12px] focus:border-brand-primary focus:outline-none"
                />
                <label className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#E4E4E7] bg-[#F5F5F5] px-3 text-[12px] font-semibold text-[#0D0D0F] hover:bg-[#E4E4E7]/60">
                  <UploadSimple size={14} />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoUpload(e, setWakahimaPhotoUrl)}
                    className="hidden"
                  />
                </label>
                {wakahimaPhotoUrl && (
                  <button
                    type="button"
                    onClick={() => setWakahimaPhotoUrl('')}
                    className="h-10 cursor-pointer rounded-[10px] border border-[#E4E4E7] px-2.5 text-[12px] font-medium text-red-600 hover:bg-red-50"
                  >
                    Hapus
                  </button>
                )}
              </div>
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-[#0D0D0F]">
                Kata-kata / Sambutan Wakahima
              </label>
              <textarea
                rows={3}
                value={wakahimaQuote}
                onChange={(e) => setWakahimaQuote(e.target.value)}
                className="mt-1.5 w-full rounded-[10px] border border-[#E4E4E7] p-3 text-[13px] focus:border-brand-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#E4E4E7] pt-4">
            {saved ? (
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand-primary">
                <CheckCircle size={16} weight="fill" /> Perubahan berhasil disimpan!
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
        <div className="space-y-4 xl:col-span-5">
          <div className="rounded-2xl bg-[#0E0E10] p-6 text-white">
            <p className="text-[11px] font-semibold uppercase" style={{ color: accentColor }}>
              ● LIVE MINI-PREVIEW
            </p>
            <div className="mt-4 rounded-xl border border-[#27272A] bg-white p-5 text-[#0D0D0F]">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: primaryColor }}
                />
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

            {/* Preview Sambutan Pimpinan */}
            <div className="mt-4 space-y-3">
              {[
                {
                  name: kahimaName,
                  role: kahimaRole,
                  quote: kahimaQuote,
                  photo: kahimaPhotoUrl,
                  badge: 'KH',
                },
                {
                  name: wakahimaName,
                  role: wakahimaRole,
                  quote: wakahimaQuote,
                  photo: wakahimaPhotoUrl,
                  badge: 'WK',
                },
              ].map((leader) => (
                <div
                  key={leader.badge}
                  className="rounded-xl border border-[#27272A] bg-[#161618] p-4"
                >
                  <p className="line-clamp-3 text-[12px] leading-relaxed text-[#D4D4D8]">
                    “{leader.quote}”
                  </p>
                  <div className="mt-3 flex items-center gap-2.5">
                    {leader.photo ? (
                      <img
                        src={leader.photo}
                        alt={leader.name}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    ) : (
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#27272A] text-[10px] font-semibold text-white">
                        {leader.badge}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-semibold text-white">{leader.name}</p>
                      <p className="truncate text-[10px] text-[#A1A1AA]">{leader.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
