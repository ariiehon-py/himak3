import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus, Trash, X } from '@phosphor-icons/react';
import { useApp } from '../../context/AppContext';
import { DEPARTMENTS } from '../../data/seedData';
import type { DepartmentKey, Pengurus, ProkerItem } from '../../types';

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
  } = useApp();

  const [tab, setTab] = useState<'pengurus' | 'berita' | 'proker'>('pengurus');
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
            Kelola data pengurus per departemen, artikel berita, dan daftar program kerja.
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
      </div>

      {/* Main Section Tabs */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'pengurus' as const, label: `Data Pengurus (${pengurus.length})` },
            { key: 'berita' as const, label: `Berita (${news.length})` },
            { key: 'proker' as const, label: `Proker (${prokers.length})` },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => {
                setTab(t.key);
                setShowPengurusForm(false);
                setShowProkerForm(false);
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
    </div>
  );
}
