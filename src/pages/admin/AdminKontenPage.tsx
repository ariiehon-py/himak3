import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus, Trash } from '@phosphor-icons/react';
import { useApp } from '../../context/AppContext';

export function AdminKontenPage() {
  const { pengurus, news, deleteNewsArticle, prokers } = useApp();
  const [tab, setTab] = useState<'pengurus' | 'berita' | 'proker'>('pengurus');
  const [search, setSearch] = useState('');

  const filteredPengurus = pengurus.filter(
    (p) =>
      !search.trim() ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.dept.toLowerCase().includes(search.toLowerCase()) ||
      p.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold text-[#0D0D0F]">Manajemen Konten</h1>
          <p className="mt-1 text-[13px] text-[#52525B]">
            Kelola database 118 pengurus (termasuk tanggal lahir), artikel berita, dan program kerja.
          </p>
        </div>
        <Link
          to="/admin/konten/berita/baru"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0F] px-5 py-2.5 text-[13px] font-semibold text-white hover:opacity-90"
        >
          <Plus size={15} />
          <span>Buat Artikel Berita</span>
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {[
            { key: 'pengurus' as const, label: `Data Pengurus (${pengurus.length})` },
            { key: 'berita' as const, label: `Berita (${news.length})` },
            { key: 'proker' as const, label: `Proker (${prokers.length})` },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors ${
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
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama / departemen..."
            className="h-9 w-64 rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-4 text-[12px] focus:border-brand-primary focus:bg-white focus:outline-none"
          />
        )}
      </div>

      {tab === 'pengurus' && (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E4E4E7] bg-white">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-[#E4E4E7] bg-[#F5F5F5] text-[11px] uppercase text-[#71717A]">
              <tr>
                <th className="px-5 py-3">Nama Pengurus</th>
                <th className="px-5 py-3">Departemen</th>
                <th className="px-5 py-3">Jabatan</th>
                <th className="px-5 py-3">Tanggal Lahir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E7]">
              {filteredPengurus.slice(0, 30).map((p) => (
                <tr key={p.id} className="hover:bg-[#F5F5F5]/50">
                  <td className="px-5 py-3 font-semibold text-[#0D0D0F]">{p.name}</td>
                  <td className="px-5 py-3 text-[#52525B]">{p.dept}</td>
                  <td className="px-5 py-3 text-[#52525B]">{p.role}</td>
                  <td className="px-5 py-3 text-[#71717A]">{p.birthday || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredPengurus.length > 30 && (
            <p className="border-t border-[#E4E4E7] px-5 py-3 text-[12px] text-[#71717A]">
              Menampilkan 30 dari {filteredPengurus.length} pengurus. Gunakan pencarian untuk menyaring nama atau departemen.
            </p>
          )}
        </div>
      )}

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

      {tab === 'proker' && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {prokers.map((p) => (
            <div key={p.id} className="rounded-2xl border border-[#E4E4E7] bg-white p-5">
              <p className="text-[11px] font-semibold uppercase text-brand-primary">
                {p.dept} · {p.status}
              </p>
              <p className="mt-1 text-[15px] font-semibold text-[#0D0D0F]">{p.name}</p>
              <p className="mt-1 text-[12px] text-[#71717A]">{p.timeline}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
