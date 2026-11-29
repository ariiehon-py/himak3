import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle } from '@phosphor-icons/react';
import { useApp } from '../context/AppContext';
import { CARD_SPRING, useGsapAnimations } from '../components/MotionPrimitives';
import type { ServiceTicket } from '../types';

export function PengaduanPage() {
  const { createTicket } = useApp();
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapAnimations(pageRef);
  const [channel, setChannel] = useState<'jaras' | 'kastrat'>('jaras');
  const [anonim, setAnonim] = useState(true);
  const [nama, setNama] = useState('');
  const [angkatan, setAngkatan] = useState('2025');

  // Jaras fields
  const [ditujukanJaras, setDitujukanJaras] = useState('Prodi / Dosen / Fakultas');
  const [kategoriJaras, setKategoriJaras] = useState('Akademik & Fasilitas Praktikum');
  const [urgensi, setUrgensi] = useState('Penting');
  const [kendala, setKendala] = useState('Ya (Sering)');
  const [bentukKendala, setBentukKendala] = useState('');
  const [pesanJaras, setPesanJaras] = useState('');
  const [buktiJaras, setBuktiJaras] = useState('');

  // Kastrat fields
  const [ditujukanKastrat, setDitujukanKastrat] = useState('Fungsionaris / Program Kerja HIMA');
  const [subjekDiadu, setSubjekDiadu] = useState('');
  const [penjelasanKastrat, setPenjelasanKastrat] = useState('');
  const [saranSolusi, setSaranSolusi] = useState('');
  const [buktiKastrat, setBuktiKastrat] = useState('');

  const [created, setCreated] = useState<ServiceTicket | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sender = anonim ? 'Anonim' : `${nama || 'Mahasiswa K3'} (Angkatan ${angkatan})`;

    if (channel === 'jaras') {
      const tk = createTicket('JRS', {
        title: bentukKendala.trim() || `Aspirasi ${kategoriJaras}`,
        requester: sender,
        organization: `JARAS · ${ditujukanJaras}`,
        driveLink: buktiJaras.trim() || undefined,
        details: {
          Kanal: 'JARAS (Hublu)',
          'Ditujukan Kepada': ditujukanJaras,
          Kategori: kategoriJaras,
          Urgensi: urgensi,
          'Kendala Kuliah': kendala,
          'Pesan Aspirasi': pesanJaras,
        },
      });
      setCreated(tk);
    } else {
      const tk = createTicket('KST', {
        title: subjekDiadu.trim() || `Pengaduan ${ditujukanKastrat}`,
        requester: sender,
        organization: `KASTRAT & DPH · ${ditujukanKastrat}`,
        driveLink: buktiKastrat.trim() || undefined,
        details: {
          Kanal: 'KASTRAT & DPH',
          'Ditujukan Untuk': ditujukanKastrat,
          'Identitas yang Diadu': subjekDiadu,
          Penjelasan: penjelasanKastrat,
          'Saran Penyelesaian': saranSolusi,
        },
      });
      setCreated(tk);
    }
  };

  return (
    <div ref={pageRef} className="mx-auto max-w-[960px] px-6 py-16">
      <div data-gsap="hero-item">
        <p className="text-[12px] font-semibold uppercase" style={{ color: 'var(--brand-primary)' }}>
          [INTERNAL · HUBLU & KASTRAT] PENGADUAN & ASPIRASI MAHASISWA
        </p>
        <h1 className="mt-2 text-[38px] font-semibold text-[#0D0D0F] sm:text-[48px]">
          Pengaduan & Aspirasi.
        </h1>
        <p className="mt-2 text-[15px] text-[#52525B]">
          Sampaikan aspirasi akademik maupun pengaduan evaluasi himpunan melalui dua kanal resmi HIMA K3 UNAIR.
        </p>
      </div>

      {/* 2-Col Aspect Selector: JARAS vs KASTRAT */}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <motion.button
          type="button"
          whileHover={{ y: -3, transition: CARD_SPRING }}
          whileTap={{ scale: 0.99 }}
          onClick={() => {
            setChannel('jaras');
            setCreated(null);
          }}
          className={`cursor-pointer rounded-2xl p-6 text-left transition-colors ${
            channel === 'jaras'
              ? 'border border-brand-accent bg-[#0E0E10] text-white shadow-lg'
              : 'border border-[#E4E4E7] bg-[#F5F5F5] text-[#0D0D0F] hover:bg-white'
          }`}
        >
          <p
            className="text-[11px] font-semibold uppercase"
            style={{ color: channel === 'jaras' ? 'var(--brand-accent)' : '#A1A1AA' }}
          >
            {channel === 'jaras' ? '● AKTIF · HUBUNGAN LUAR (HUBLU)' : 'HUBUNGAN LUAR (HUBLU)'}
          </p>
          <h2 className="mt-2 text-[20px] font-semibold">JARAS — Jaring Aspirasi</h2>
          <p
            className={`mt-2 text-[13px] leading-relaxed ${
              channel === 'jaras' ? 'text-[#A1A1AA]' : 'text-[#52525B]'
            }`}
          >
            Salurkan aspirasi akademik, fasilitas praktikum, dan kendala perkuliahan mahasiswa D-IV K3 UNAIR.
          </p>
          <p className="mt-4 text-[11px] font-medium opacity-80">
            Cakupan: Akademik · Fasilitas Praktikum · Kendala Kuliah · Harapan Prodi
          </p>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -3, transition: CARD_SPRING }}
          whileTap={{ scale: 0.99 }}
          onClick={() => {
            setChannel('kastrat');
            setCreated(null);
          }}
          className={`cursor-pointer rounded-2xl p-6 text-left transition-colors ${
            channel === 'kastrat'
              ? 'border border-brand-accent bg-[#0E0E10] text-white shadow-lg'
              : 'border border-[#E4E4E7] bg-[#F5F5F5] text-[#0D0D0F] hover:bg-white'
          }`}
        >
          <p
            className="text-[11px] font-semibold uppercase"
            style={{ color: channel === 'kastrat' ? 'var(--brand-accent)' : '#A1A1AA' }}
          >
            {channel === 'kastrat'
              ? '● AKTIF · KASTRAT & DEWAN PENGAWAS (DPH)'
              : 'KASTRAT & DEWAN PENGAWAS (DPH)'}
          </p>
          <h2 className="mt-2 text-[20px] font-semibold">KASTRAT — Pengaduan & Evaluasi</h2>
          <p
            className={`mt-2 text-[13px] leading-relaxed ${
              channel === 'kastrat' ? 'text-[#A1A1AA]' : 'text-[#52525B]'
            }`}
          >
            Sampaikan pengaduan, kritik kinerja fungsionaris, evaluasi proker, dan kajian isu strategis himpunan.
          </p>
          <p className="mt-4 text-[11px] font-medium opacity-80">
            Cakupan: Kinerja Fungsionaris · Evaluasi Proker · Identitas Diadu · Saran Solusi
          </p>
        </motion.button>
      </div>

      {created ? (
        <div className="mt-8 rounded-[20px] bg-[#0E0E10] p-8 text-white">
          <div className="flex items-center gap-2 text-brand-accent">
            <CheckCircle size={22} weight="fill" />
            <span className="text-[12px] font-semibold uppercase">Berhasil Terkirim</span>
          </div>
          <h3 className="mt-3 text-[26px] font-semibold">
            Kode Resi Anda: <span style={{ color: 'var(--brand-accent)' }}>{created.code}</span>
          </h3>
          <p className="mt-2 text-[14px] text-[#A1A1AA]">
            Simpan kode resi di atas untuk memantau tindak lanjut dari pengurus {channel === 'jaras' ? 'Hublu' : 'DPH & Kastrat'}.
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
              className="cursor-pointer rounded-full border border-[#27272A] px-5 py-2.5 text-[13px] font-medium text-[#D4D4D8]"
            >
              Kirim Laporan Lain
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 rounded-[20px] border border-[#E4E4E7] bg-white p-7 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-[18px] font-semibold text-[#0D0D0F]">
              {channel === 'jaras'
                ? 'Formulir Jaring Aspirasi (Jaras)'
                : 'Formulir Pengaduan & Evaluasi Kastrat'}
            </h3>
            <span
              className="rounded-full bg-[#0E0E10] px-3.5 py-1 text-[11px] font-semibold"
              style={{ color: 'var(--brand-accent)' }}
            >
              {channel === 'jaras' ? 'STATE TAB JARAS · HUBLU' : 'STATE TAB KASTRAT · DPH'}
            </span>
          </div>

          {/* Anonim Toggle Bar */}
          <div className="flex items-center justify-between gap-4 rounded-xl border border-[#E4E4E7] bg-[#F5F5F5] px-5 py-3.5">
            <div>
              <p className="text-[14px] font-semibold text-[#0D0D0F]">Kirim sebagai Anonim</p>
              <p className="text-[12px] text-[#52525B]">
                Identitas dirahasiakan penuh atau nonaktifkan untuk mencantumkan Nama & Angkatan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAnonim((v) => !v)}
              className={`flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors ${
                anonim ? 'justify-end bg-brand-primary' : 'justify-start bg-[#D4D4D8]'
              }`}
              aria-label="Toggle Anonim"
            >
              <span className="h-5 w-5 rounded-full bg-white shadow" />
            </button>
          </div>

          {!anonim && (
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-1">Nama Lengkap</label>
                <input id="pengaduanpage-field-1"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Nama mahasiswa"
                  className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-2">Angkatan</label>
                <select id="pengaduanpage-field-2"
                  value={angkatan}
                  onChange={(e) => setAngkatan(e.target.value)}
                  className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] focus:border-brand-primary focus:outline-none"
                >
                  {['2026', '2025', '2024', '2023', '2022'].map((y) => (
                    <option key={y}>{y}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {channel === 'jaras' ? (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-3">
                    Masukan ditujukan kepada
                  </label>
                  <select id="pengaduanpage-field-3"
                    value={ditujukanJaras}
                    onChange={(e) => setDitujukanJaras(e.target.value)}
                    className="mt-2 h-11 w-full rounded-[10px] border border-brand-primary bg-white px-4 text-[13px] focus:outline-none"
                  >
                    <option>Prodi / Dosen / Fakultas</option>
                    <option>Laboratorium & Praktikum K3</option>
                    <option>HIMA K3 UNAIR</option>
                    <option>Lainnya</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-4">
                    Kategori aspirasi
                  </label>
                  <select id="pengaduanpage-field-4"
                    value={kategoriJaras}
                    onChange={(e) => setKategoriJaras(e.target.value)}
                    className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] focus:border-brand-primary focus:outline-none"
                  >
                    <option>Akademik & Fasilitas Praktikum</option>
                    <option>Jadwal & Sistem Perkuliahan</option>
                    <option>Kemahasiswaan & UKT</option>
                    <option>Lainnya</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-5">
                    Tingkat urgensi
                  </label>
                  <select id="pengaduanpage-field-5"
                    value={urgensi}
                    onChange={(e) => setUrgensi(e.target.value)}
                    className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] focus:border-brand-primary focus:outline-none"
                  >
                    <option>Sangat Penting</option>
                    <option>Penting</option>
                    <option>Biasa</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-6">
                    Mengalami kendala kuliah & frekuensi
                  </label>
                  <select id="pengaduanpage-field-6"
                    value={kendala}
                    onChange={(e) => setKendala(e.target.value)}
                    className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-4 text-[13px] focus:border-brand-primary focus:outline-none"
                  >
                    <option>Ya (Sering)</option>
                    <option>Ya (Kadang-kadang)</option>
                    <option>Tidak Pernah</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-7">
                  Bentuk kendala kuliah & harapan untuk D-IV K3 UNAIR
                </label>
                <input id="pengaduanpage-field-7"
                  required
                  value={bentukKendala}
                  onChange={(e) => setBentukKendala(e.target.value)}
                  placeholder="Contoh: Kalibrasi alat Sound Level Meter Lab Higiene Industri & jadwal praktikum lebih teratur"
                  className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-8">
                  Pesan aspirasi lengkap
                </label>
                <textarea id="pengaduanpage-field-8"
                  required
                  rows={4}
                  value={pesanJaras}
                  onChange={(e) => setPesanJaras(e.target.value)}
                  placeholder="Tuliskan detail aspirasi, kendala pembelajaran, dan harapan perbaikan untuk Prodi D-IV K3 UNAIR..."
                  className="mt-2 w-full rounded-[10px] border border-[#E4E4E7] p-4 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-9">
                  Bukti lampiran / foto pendukung (opsional)
                </label>
                <input id="pengaduanpage-field-9"
                  value={buktiJaras}
                  onChange={(e) => setBuktiJaras(e.target.value)}
                  placeholder="https://drive.google.com/..."
                  className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>
            </>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-10">
                    Pengaduan ditujukan untuk
                  </label>
                  <select id="pengaduanpage-field-10"
                    value={ditujukanKastrat}
                    onChange={(e) => setDitujukanKastrat(e.target.value)}
                    className="mt-2 h-11 w-full rounded-[10px] border border-brand-primary bg-white px-4 text-[13px] focus:outline-none"
                  >
                    <option>Fungsionaris / Program Kerja HIMA</option>
                    <option>Kinerja Departemen / BPH</option>
                    <option>Isu Strategis Kampus & K3</option>
                    <option>Lainnya</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-11">
                    Identitas yang diadu / subjek isu
                  </label>
                  <input id="pengaduanpage-field-11"
                    required
                    value={subjekDiadu}
                    onChange={(e) => setSubjekDiadu(e.target.value)}
                    placeholder="Contoh: Nama fungsionaris, departemen, atau nama proker terkait"
                    className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-12">
                  Penjelasan pengaduan & kronologi
                </label>
                <textarea id="pengaduanpage-field-12"
                  required
                  rows={4}
                  value={penjelasanKastrat}
                  onChange={(e) => setPenjelasanKastrat(e.target.value)}
                  placeholder="Uraikan kronologi pengaduan terkait kinerja fungsionaris, pelaksanaan program kerja HIMA K3, atau isu strategis..."
                  className="mt-2 w-full rounded-[10px] border border-[#E4E4E7] p-4 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-13">
                  Saran penyelesaian / rekomendasi aksi
                </label>
                <textarea id="pengaduanpage-field-13"
                  required
                  rows={3}
                  value={saranSolusi}
                  onChange={(e) => setSaranSolusi(e.target.value)}
                  placeholder="Tuliskan saran perbaikan, evaluasi, atau rekomendasi tindak lanjut yang diharapkan..."
                  className="mt-2 w-full rounded-[10px] border border-[#E4E4E7] p-4 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#0D0D0F]" htmlFor="pengaduanpage-field-14">
                  Bukti lampiran / dokumentasi pendukung (opsional)
                </label>
                <input id="pengaduanpage-field-14"
                  value={buktiKastrat}
                  onChange={(e) => setBuktiKastrat(e.target.value)}
                  placeholder="https://drive.google.com/..."
                  className="mt-2 h-11 w-full rounded-[10px] border border-[#E4E4E7] px-4 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>
            </>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4E7] pt-5">
            <p className="text-[12px] text-[#52525B]">
              Kode resi pelacakan akan diterbitkan setelah laporan dikirim.
            </p>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0D0D0F] px-6 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
            >
              <span>{channel === 'jaras' ? 'Kirim Aspirasi Jaras' : 'Kirim Pengaduan Kastrat'}</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
