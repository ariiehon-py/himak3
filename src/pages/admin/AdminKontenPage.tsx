import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle, Plus, Trash, UploadSimple, X } from '@phosphor-icons/react';
import { useApp } from '../../context/AppContext';
import { DEPARTMENTS } from '../../data/seedData';
import type { DepartmentKey, GalleryItem, Pengurus, ProkerItem } from '../../types';

function compressImageToDataUrl(file: File, maxWidth = 1200, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file'));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error('Format gambar tidak valid'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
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

export function AdminKontenPage() {
  const {
    pengurus,
    addPengurus,
    updatePengurus,
    deletePengurus,
    news,
    deleteNewsArticle,
    prokers,
    addProker,
    updateProker,
    deleteProker,
    gallery,
    addGalleryItem,
    updateGalleryItem,
    deleteGalleryItem,
    setFeaturedGalleryItem,
  } = useApp();

  const [tab, setTab] = useState<'pengurus' | 'berita' | 'proker' | 'dokumentasi'>('pengurus');
  const [selectedDept, setSelectedDept] = useState<DepartmentKey>('BPH');
  const [selectedProkerDept, setSelectedProkerDept] = useState<DepartmentKey>('BPH');
  const [search, setSearch] = useState('');

  // Pengurus form state (Add / Edit)
  const [showPengurusForm, setShowPengurusForm] = useState(false);
  const [editingPengurusId, setEditingPengurusId] = useState<string | null>(null);
  const [pName, setPName] = useState('');
  const [pDept, setPDept] = useState<DepartmentKey>('BPH');
  const [pRole, setPRole] = useState('');
  const [pBirthday, setPBirthday] = useState('');

  // Proker form state (Add / Edit)
  const [showProkerForm, setShowProkerForm] = useState(false);
  const [editingProkerId, setEditingProkerId] = useState<string | null>(null);
  const [prName, setPrName] = useState('');
  const [prDept, setPrDept] = useState<DepartmentKey>('BPH');
  const [prTimeline, setPrTimeline] = useState('');
  const [prStatus, setPrStatus] = useState<ProkerItem['status']>('Berjalan');
  const [prDesc, setPrDesc] = useState('');

  // Dokumentasi Pilihan form state (Add / Edit)
  const [showGalleryForm, setShowGalleryForm] = useState(false);
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [gLabel, setGLabel] = useState('');
  const [gTitle, setGTitle] = useState('');
  const [gDesc, setGDesc] = useState('');
  const [gImageUrl, setGImageUrl] = useState('');
  const [gTheme, setGTheme] = useState<GalleryItem['theme']>('dark');
  const [gLink, setGLink] = useState('');
  const [gFeatured, setGFeatured] = useState(false);
  const [gUploadError, setGUploadError] = useState('');

  const openNewPengurus = () => {
    setEditingPengurusId(null);
    setPName('');
    setPDept(selectedDept);
    setPRole('');
    setPBirthday('');
    setShowPengurusForm(true);
  };

  const openEditPengurus = (item: Pengurus) => {
    setEditingPengurusId(item.id);
    setPName(item.name);
    setPDept(item.dept);
    setPRole(item.role);
    setPBirthday(item.birthday || '');
    setShowPengurusForm(true);
  };

  const handleSavePengurus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName.trim() || !pRole.trim()) return;
    if (editingPengurusId) {
      updatePengurus(editingPengurusId, {
        name: pName.trim(),
        dept: pDept,
        role: pRole.trim(),
        birthday: pBirthday.trim(),
      });
    } else {
      addPengurus({
        name: pName.trim(),
        dept: pDept,
        role: pRole.trim(),
        birthday: pBirthday.trim(),
        photoUrl: '',
      });
      setSelectedDept(pDept);
    }
    setShowPengurusForm(false);
    setEditingPengurusId(null);
  };

  const openNewProker = () => {
    setEditingProkerId(null);
    setPrName('');
    setPrDept(selectedProkerDept);
    setPrTimeline('');
    setPrStatus('Berjalan');
    setPrDesc('');
    setShowProkerForm(true);
  };

  const openEditProker = (item: ProkerItem) => {
    setEditingProkerId(item.id);
    setPrName(item.name);
    setPrDept(item.dept);
    setPrTimeline(item.timeline);
    setPrStatus(item.status);
    setPrDesc(item.description);
    setShowProkerForm(true);
  };

  const handleSaveProker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prName.trim()) return;
    if (editingProkerId) {
      updateProker(editingProkerId, {
        name: prName.trim(),
        dept: prDept,
        timeline: prTimeline.trim() || 'Sepanjang Periode',
        status: prStatus,
        description: prDesc.trim(),
      });
    } else {
      addProker({
        name: prName.trim(),
        dept: prDept,
        timeline: prTimeline.trim() || 'Sepanjang Periode',
        status: prStatus,
        description: prDesc.trim(),
      });
      setSelectedProkerDept(prDept);
    }
    setShowProkerForm(false);
    setEditingProkerId(null);
  };

  const openNewGallery = () => {
    setEditingGalleryId(null);
    setGLabel('');
    setGTitle('');
    setGDesc('');
    setGImageUrl('');
    setGTheme('dark');
    setGLink('');
    setGFeatured(gallery.length === 0);
    setGUploadError('');
    setShowGalleryForm(true);
  };

  const openEditGallery = (item: GalleryItem) => {
    setEditingGalleryId(item.id);
    setGLabel(item.label);
    setGTitle(item.title);
    setGDesc(item.description || '');
    setGImageUrl(item.imageUrl || '');
    setGTheme(item.theme);
    setGLink(item.link || '');
    setGFeatured(Boolean(item.featured));
    setGUploadError('');
    setShowGalleryForm(true);
  };

  const handleGalleryFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setGUploadError('');
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setGImageUrl(dataUrl);
    } catch {
      setGUploadError('Gagal memproses gambar. Gunakan file JPG/PNG/WebP.');
    }
  };

  const handleSaveGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gTitle.trim()) return;
    const payload = {
      label: gLabel.trim() || 'DOKUMENTASI HIMA K3',
      title: gTitle.trim(),
      description: gDesc.trim(),
      imageUrl: gImageUrl.trim(),
      theme: gTheme,
      link: gLink.trim(),
      featured: gFeatured,
    };
    if (editingGalleryId) {
      updateGalleryItem(editingGalleryId, payload);
      if (gFeatured) setFeaturedGalleryItem(editingGalleryId);
    } else {
      addGalleryItem(payload);
    }
    setShowGalleryForm(false);
    setEditingGalleryId(null);
  };

  const normalizedSearch = search.trim().toLowerCase();
  const visiblePengurus = pengurus.filter((p) => {
    if (normalizedSearch) {
      return (
        p.name.toLowerCase().includes(normalizedSearch) ||
        p.dept.toLowerCase().includes(normalizedSearch) ||
        p.role.toLowerCase().includes(normalizedSearch)
      );
    }
    return p.dept === selectedDept;
  });

  const visibleProkers = prokers.filter((pr) => pr.dept === selectedProkerDept);

  return (
    <div className="p-6 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#0D0D0F]">Manajemen Konten</h1>
          <p className="mt-1 text-[13px] text-[#52525B]">
            Kelola data pengurus per departemen, artikel berita, program kerja, dan dokumentasi pilihan beranda.
          </p>
        </div>

        {/* Context-aware primary CTA button matching active tab */}
        {tab === 'pengurus' && (
          <button
            type="button"
            onClick={openNewPengurus}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0D0D0F] px-5 py-2.5 text-[13px] font-semibold text-white hover:opacity-90"
          >
            <Plus size={15} />
            <span>Tambah Pengurus</span>
          </button>
        )}
        {tab === 'berita' && (
          <Link
            to="/admin/konten/berita/baru"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0F] px-5 py-2.5 text-[13px] font-semibold text-white hover:opacity-90"
          >
            <Plus size={15} />
            <span>Buat Artikel Berita</span>
          </Link>
        )}
        {tab === 'proker' && (
          <button
            type="button"
            onClick={openNewProker}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0D0D0F] px-5 py-2.5 text-[13px] font-semibold text-white hover:opacity-90"
          >
            <Plus size={15} />
            <span>Tambah Proker</span>
          </button>
        )}
        {tab === 'dokumentasi' && (
          <button
            type="button"
            onClick={openNewGallery}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0D0D0F] px-5 py-2.5 text-[13px] font-semibold text-white hover:opacity-90"
          >
            <Plus size={15} />
            <span>Tambah Dokumentasi</span>
          </button>
        )}
      </div>

      {/* Main Section Tabs */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'pengurus' as const, label: `Data Pengurus (${pengurus.length})` },
            { key: 'berita' as const, label: `Berita (${news.length})` },
            { key: 'proker' as const, label: `Proker (${prokers.length})` },
            { key: 'dokumentasi' as const, label: `Dokumentasi Pilihan (${gallery.length})` },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => {
                setTab(t.key);
                setShowPengurusForm(false);
                setShowProkerForm(false);
                setShowGalleryForm(false);
              }}
              className={`cursor-pointer rounded-full px-4 py-2 text-[12px] font-semibold transition-colors ${
                tab === t.key
                  ? 'bg-[#0E0E10] text-white'
                  : 'border border-[#E4E4E7] bg-white text-[#52525B] hover:bg-[#F5F5F5]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'pengurus' && (
          <div>
            <label htmlFor="admin-pengurus-search" className="sr-only">
              Cari pengurus
            </label>
            <input
              id="admin-pengurus-search"
              name="adminPengurusSearch"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama / jabatan di semua dept..."
              className="h-9 w-64 rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-4 text-[12px] focus:border-brand-primary focus:bg-white focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* TAB 1: PENGURUS (Grouped by Department + Add/Edit/Delete) */}
      {tab === 'pengurus' && (
        <div className="mt-6 space-y-5">
          {showPengurusForm && (
            <form
              onSubmit={handleSavePengurus}
              className="space-y-4 rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[15px] font-semibold text-[#0D0D0F]">
                  {editingPengurusId ? 'Edit Data Pengurus' : 'Tambah Pengurus Baru'}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowPengurusForm(false)}
                  aria-label="Tutup form pengurus"
                  className="cursor-pointer p-1 text-[#52525B] hover:text-[#0D0D0F]"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label htmlFor="form-p-name" className="block text-[12px] font-medium text-[#0D0D0F]">
                    Nama Lengkap
                  </label>
                  <input
                    id="form-p-name"
                    required
                    value={pName}
                    onChange={(e) => setPName(e.target.value)}
                    placeholder="Nama pengurus"
                    className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="form-p-dept" className="block text-[12px] font-medium text-[#0D0D0F]">
                    Departemen
                  </label>
                  <select
                    id="form-p-dept"
                    value={pDept}
                    onChange={(e) => setPDept(e.target.value as DepartmentKey)}
                    className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d.key} value={d.key}>
                        {d.shortName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="form-p-role" className="block text-[12px] font-medium text-[#0D0D0F]">
                    Jabatan
                  </label>
                  <input
                    id="form-p-role"
                    required
                    value={pRole}
                    onChange={(e) => setPRole(e.target.value)}
                    placeholder="Contoh: PJ Design Creative"
                    className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="form-p-bday" className="block text-[12px] font-medium text-[#0D0D0F]">
                    Tanggal Lahir (DD-MM-YYYY)
                  </label>
                  <input
                    id="form-p-bday"
                    value={pBirthday}
                    onChange={(e) => setPBirthday(e.target.value)}
                    placeholder="17-08-2005"
                    className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPengurusForm(false)}
                  className="cursor-pointer rounded-full border border-[#E4E4E7] bg-white px-4 py-2 text-[12px] font-medium text-[#52525B]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#0D0D0F] px-5 py-2 text-[12px] font-semibold text-white hover:opacity-90"
                >
                  {editingPengurusId ? 'Simpan Perubahan' : 'Simpan Pengurus'}
                </button>
              </div>
            </form>
          )}

          {/* Department Selector Pills */}
          {!normalizedSearch && (
            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((d) => {
                const count = pengurus.filter((p) => p.dept === d.key).length;
                const active = selectedDept === d.key;
                return (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => setSelectedDept(d.key)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                      active
                        ? 'bg-brand-primary text-white'
                        : 'border border-[#E4E4E7] bg-[#F5F5F5] text-[#52525B] hover:bg-white hover:text-[#0D0D0F]'
                    }`}
                  >
                    {d.shortName} ({count})
                  </button>
                );
              })}
            </div>
          )}

          <div className="overflow-x-auto rounded-2xl border border-[#E4E4E7] bg-white">
            <table className="w-full text-left text-[13px]">
              <thead className="border-b border-[#E4E4E7] bg-[#F5F5F5] text-[11px] uppercase text-[#52525B]">
                <tr>
                  <th className="px-5 py-3">Nama Pengurus</th>
                  <th className="px-5 py-3">Departemen</th>
                  <th className="px-5 py-3">Jabatan</th>
                  <th className="px-5 py-3">Tanggal Lahir</th>
                  <th className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E7]">
                {visiblePengurus.length > 0 ? (
                  visiblePengurus.map((p) => (
                    <tr key={p.id} className="hover:bg-[#F5F5F5]/50">
                      <td className="px-5 py-3 font-semibold text-[#0D0D0F]">{p.name}</td>
                      <td className="px-5 py-3 text-[#52525B]">{p.dept}</td>
                      <td className="px-5 py-3 text-[#52525B]">{p.role}</td>
                      <td className="px-5 py-3 text-[#52525B]">{p.birthday || '—'}</td>
                      <td className="px-5 py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditPengurus(p)}
                            className="cursor-pointer rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-3 py-1 text-[11px] font-semibold text-[#0D0D0F] hover:bg-[#E4E4E7]/70"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deletePengurus(p.id)}
                            aria-label={`Hapus ${p.name}`}
                            className="cursor-pointer p-1 text-[#52525B] hover:text-red-600"
                            title="Hapus"
                          >
                            <Trash size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-[13px] text-[#52525B]">
                      Tidak ada data pengurus yang cocok.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: BERITA */}
      {tab === 'berita' && (
        <div className="mt-6 divide-y divide-[#E4E4E7] overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white">
          {news.length > 0 ? (
            news.map((n) => (
              <div key={n.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase text-brand-primary">
                    {n.category} · {n.status} · {n.date}
                  </p>
                  <p className="truncate text-[15px] font-semibold text-[#0D0D0F]">{n.title}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <Link
                    to={`/admin/konten/berita/edit/${n.id}`}
                    className="rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-3.5 py-1.5 text-[12px] font-semibold text-[#0D0D0F] transition-colors hover:bg-[#E4E4E7]/70"
                  >
                    Edit
                  </Link>
                  <Link
                    to={`/berita/${n.slug}`}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-brand-primary hover:underline"
                  >
                    Lihat <ArrowUpRight size={13} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => deleteNewsArticle(n.id)}
                    aria-label={`Hapus artikel ${n.title}`}
                    className="cursor-pointer p-1.5 text-[#52525B] hover:text-red-600"
                    title="Hapus"
                  >
                    <Trash size={15} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-12 text-center text-[13px] text-[#52525B]">
              Belum ada artikel berita. Klik <strong>Buat Artikel Berita</strong> untuk mulai menulis.
            </div>
          )}
        </div>
      )}

      {/* TAB 3: PROKER (Grouped by Department + Add/Edit/Delete) */}
      {tab === 'proker' && (
        <div className="mt-6 space-y-5">
          {showProkerForm && (
            <form
              onSubmit={handleSaveProker}
              className="space-y-4 rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[15px] font-semibold text-[#0D0D0F]">
                  {editingProkerId ? 'Edit Program Kerja' : 'Tambah Program Kerja Baru'}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowProkerForm(false)}
                  aria-label="Tutup form proker"
                  className="cursor-pointer p-1 text-[#52525B] hover:text-[#0D0D0F]"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label htmlFor="form-pr-name" className="block text-[12px] font-medium text-[#0D0D0F]">
                    Nama Program Kerja
                  </label>
                  <input
                    id="form-pr-name"
                    required
                    value={prName}
                    onChange={(e) => setPrName(e.target.value)}
                    placeholder="Nama proker"
                    className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="form-pr-dept" className="block text-[12px] font-medium text-[#0D0D0F]">
                    Departemen
                  </label>
                  <select
                    id="form-pr-dept"
                    value={prDept}
                    onChange={(e) => setPrDept(e.target.value as DepartmentKey)}
                    className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d.key} value={d.key}>
                        {d.shortName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="form-pr-timeline" className="block text-[12px] font-medium text-[#0D0D0F]">
                    Jadwal / Timeline
                  </label>
                  <input
                    id="form-pr-timeline"
                    value={prTimeline}
                    onChange={(e) => setPrTimeline(e.target.value)}
                    placeholder="Contoh: Oktober 2026"
                    className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="form-pr-status" className="block text-[12px] font-medium text-[#0D0D0F]">
                    Status
                  </label>
                  <select
                    id="form-pr-status"
                    value={prStatus}
                    onChange={(e) => setPrStatus(e.target.value as ProkerItem['status'])}
                    className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] focus:border-brand-primary focus:outline-none"
                  >
                    <option>Berjalan</option>
                    <option>Mendatang</option>
                    <option>Selesai</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="form-pr-desc" className="block text-[12px] font-medium text-[#0D0D0F]">
                  Deskripsi Singkat
                </label>
                <textarea
                  id="form-pr-desc"
                  rows={2}
                  value={prDesc}
                  onChange={(e) => setPrDesc(e.target.value)}
                  placeholder="Jelaskan singkat tujuan & kegiatan proker..."
                  className="mt-1.5 w-full rounded-[10px] border border-[#E4E4E7] bg-white p-3 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowProkerForm(false)}
                  className="cursor-pointer rounded-full border border-[#E4E4E7] bg-white px-4 py-2 text-[12px] font-medium text-[#52525B]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#0D0D0F] px-5 py-2 text-[12px] font-semibold text-white hover:opacity-90"
                >
                  {editingProkerId ? 'Simpan Perubahan' : 'Simpan Proker'}
                </button>
              </div>
            </form>
          )}

          {/* Proker Department Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {DEPARTMENTS.map((d) => {
              const count = prokers.filter((pr) => pr.dept === d.key).length;
              const active = selectedProkerDept === d.key;
              return (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => setSelectedProkerDept(d.key)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                    active
                      ? 'bg-brand-primary text-white'
                      : 'border border-[#E4E4E7] bg-[#F5F5F5] text-[#52525B] hover:bg-white hover:text-[#0D0D0F]'
                  }`}
                >
                  {d.shortName} ({count})
                </button>
              );
            })}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProkers.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold uppercase text-brand-primary">
                      {p.dept} · {p.status}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditProker(p)}
                        className="cursor-pointer rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#0D0D0F] hover:bg-[#E4E4E7]/70"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProker(p.id)}
                        aria-label={`Hapus proker ${p.name}`}
                        className="cursor-pointer p-1 text-[#52525B] hover:text-red-600"
                        title="Hapus"
                      >
                        <Trash size={14} />
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 text-[16px] font-semibold text-[#0D0D0F]">{p.name}</p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#52525B]">
                    {p.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#E4E4E7] pt-3 text-[12px] text-[#52525B]">
                  Jadwal: {p.timeline}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: DOKUMENTASI PILIHAN BERANDA */}
      {tab === 'dokumentasi' && (
        <div className="mt-6 space-y-5">
          {showGalleryForm && (
            <form
              onSubmit={handleSaveGallery}
              className="space-y-4 rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[15px] font-semibold text-[#0D0D0F]">
                  {editingGalleryId ? 'Edit Dokumentasi Pilihan' : 'Tambah Dokumentasi Pilihan'}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowGalleryForm(false)}
                  aria-label="Tutup form dokumentasi"
                  className="cursor-pointer p-1 text-[#52525B] hover:text-[#0D0D0F]"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[12px] font-medium text-[#0D0D0F]">
                    Label Tanggal & Departemen *
                  </label>
                  <input
                    required
                    value={gLabel}
                    onChange={(e) => setGLabel(e.target.value)}
                    placeholder="Contoh: OKTOBER 2026 · PSDM & ILPRES"
                    className="h-10 w-full rounded-xl border border-[#E4E4E7] bg-white px-3.5 text-[13px] focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-medium text-[#0D0D0F]">
                    Judul Kegiatan *
                  </label>
                  <input
                    required
                    value={gTitle}
                    onChange={(e) => setGTitle(e.target.value)}
                    placeholder="Contoh: SHIELD & Praktik Pemadaman Kebakaran"
                    className="h-10 w-full rounded-xl border border-[#E4E4E7] bg-white px-3.5 text-[13px] focus:border-brand-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[12px] font-medium text-[#0D0D0F]">
                  Deskripsi Singkat (Opsional)
                </label>
                <textarea
                  rows={2}
                  value={gDesc}
                  onChange={(e) => setGDesc(e.target.value)}
                  placeholder="Ringkasan singkat dokumentasi kegiatan..."
                  className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-[13px] focus:border-brand-primary focus:outline-none"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[12px] font-medium text-[#0D0D0F]">
                    Foto Dokumentasi (Upload atau URL)
                  </label>
                  <div className="flex gap-2">
                    <input
                      value={gImageUrl.startsWith('data:') ? '(Foto terupload dari perangkat)' : gImageUrl}
                      onChange={(e) => setGImageUrl(e.target.value)}
                      placeholder="https://... atau klik Upload"
                      className="h-10 flex-1 rounded-xl border border-[#E4E4E7] bg-white px-3.5 text-[13px] focus:border-brand-primary focus:outline-none"
                    />
                    <label className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#E4E4E7] bg-white px-3.5 text-[12px] font-semibold text-[#0D0D0F] hover:bg-[#E4E4E7]/50">
                      <UploadSimple size={14} />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleGalleryFileChange}
                        className="hidden"
                      />
                    </label>
                    {gImageUrl && (
                      <button
                        type="button"
                        onClick={() => setGImageUrl('')}
                        className="h-10 cursor-pointer rounded-xl border border-[#E4E4E7] bg-white px-3 text-[12px] font-medium text-red-600 hover:bg-red-50"
                      >
                        Hapus
                      </button>
                    )}
                  </div>
                  {gUploadError && (
                    <p className="mt-1 text-[11px] text-red-600">{gUploadError}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-medium text-[#0D0D0F]">
                    Link Tujuan (Opsional)
                  </label>
                  <input
                    value={gLink}
                    onChange={(e) => setGLink(e.target.value)}
                    placeholder="Contoh: /proker atau https://drive.google.com/..."
                    className="h-10 w-full rounded-xl border border-[#E4E4E7] bg-white px-3.5 text-[13px] focus:border-brand-primary focus:outline-none"
                  />
                </div>
              </div>

              {gImageUrl && (
                <div className="relative h-36 w-full max-w-sm overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#0E0E10]">
                  <img
                    src={gImageUrl}
                    alt="Preview dokumentasi"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-medium text-[#52525B]">
                      Tema Kartu (jika tanpa foto):
                    </span>
                    {(
                      [
                        { key: 'dark', label: 'Gelap' },
                        { key: 'light', label: 'Terang' },
                        { key: 'slate', label: 'Slate' },
                      ] as const
                    ).map((th) => (
                      <button
                        key={th.key}
                        type="button"
                        onClick={() => setGTheme(th.key)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold ${
                          gTheme === th.key
                            ? 'bg-[#0E0E10] text-white'
                            : 'border border-[#E4E4E7] bg-white text-[#52525B]'
                        }`}
                      >
                        {th.label}
                      </button>
                    ))}
                  </div>

                  <label className="inline-flex cursor-pointer items-center gap-2 text-[12px] font-medium text-[#0D0D0F]">
                    <input
                      type="checkbox"
                      checked={gFeatured}
                      onChange={(e) => setGFeatured(e.target.checked)}
                      className="h-4 w-4 rounded accent-[#0369A1]"
                    />
                    <span>Jadikan Kartu Utama (Bento Besar)</span>
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowGalleryForm(false)}
                    className="cursor-pointer rounded-full border border-[#E4E4E7] bg-white px-4 py-2 text-[12px] font-semibold text-[#52525B] hover:bg-[#F5F5F5]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-[#0D0D0F] px-5 py-2 text-[12px] font-semibold text-white hover:opacity-90"
                  >
                    {editingGalleryId ? 'Simpan Perubahan' : 'Simpan Dokumentasi'}
                  </button>
                </div>
              </div>
            </form>
          )}

          <p className="text-[12px] text-[#52525B]">
            Kartu bertanda <strong>Utama</strong> tampil di slot besar kiri pada bagian{' '}
            <em>Dokumentasi Pilihan</em> di Beranda. Kartu ke-2 & ke-3 tampil di sisi kanan, dan
            kartu tambahan tampil di baris bawah.
          </p>

          {gallery.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item) => {
                const hasImg = Boolean(item.imageUrl?.trim());
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white"
                  >
                    {/* Visual Thumbnail / Card Preview */}
                    <div
                      className={`relative flex h-36 flex-col justify-between p-4 ${
                        hasImg
                          ? 'bg-[#0E0E10] text-white'
                          : item.theme === 'light'
                            ? 'bg-[#F5F5F5] text-[#0D0D0F]'
                            : item.theme === 'slate'
                              ? 'bg-[#161B22] text-white'
                              : 'bg-[#0E0E10] text-white'
                      }`}
                    >
                      {hasImg && (
                        <>
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
                        </>
                      )}
                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span className="truncate text-[10px] font-semibold uppercase opacity-90">
                          {item.label}
                        </span>
                        {item.featured && (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#38BDF8] px-2 py-0.5 text-[10px] font-bold text-[#0E0E10]">
                            <CheckCircle size={10} weight="fill" />
                            Utama
                          </span>
                        )}
                      </div>
                      <p className="relative z-10 line-clamp-2 text-[15px] font-semibold leading-snug">
                        {item.title}
                      </p>
                    </div>

                    {/* Card Meta & Actions */}
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <p className="line-clamp-2 text-[12px] text-[#52525B]">
                          {item.description || 'Tanpa deskripsi tambahan.'}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-[#52525B]">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F5] px-2.5 py-0.5">
                            {hasImg ? 'Dengan Foto' : `Tema ${item.theme}`}
                          </span>
                          {item.link && (
                            <span className="inline-flex items-center gap-0.5 truncate rounded-full bg-[#F5F5F5] px-2.5 py-0.5">
                              <ArrowUpRight size={11} />
                              {item.link}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#E4E4E7] pt-3">
                        {!item.featured ? (
                          <button
                            type="button"
                            onClick={() => setFeaturedGalleryItem(item.id)}
                            className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-brand-primary hover:underline"
                          >
                            <CheckCircle size={12} />
                            <span>Jadikan Utama</span>
                          </button>
                        ) : (
                          <span className="text-[11px] font-medium text-[#52525B]">
                            Slot Bento Utama
                          </span>
                        )}
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditGallery(item)}
                            className="cursor-pointer rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#0D0D0F] hover:bg-[#E4E4E7]/70"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteGalleryItem(item.id)}
                            aria-label={`Hapus dokumentasi ${item.title}`}
                            className="cursor-pointer p-1 text-[#52525B] hover:text-red-600"
                            title="Hapus"
                          >
                            <Trash size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#E4E4E7] bg-[#F5F5F5] p-10 text-center">
              <p className="text-[14px] font-medium text-[#0D0D0F]">
                Belum ada Dokumentasi Pilihan.
              </p>
              <button
                type="button"
                onClick={openNewGallery}
                className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0D0D0F] px-4 py-2 text-[12px] font-semibold text-white"
              >
                <Plus size={14} />
                <span>Tambah Dokumentasi Pertama</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
