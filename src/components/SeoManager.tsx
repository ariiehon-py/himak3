import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const SITE_ORIGIN = 'https://hima.k3unair.com';

interface SeoMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

const ROUTE_META: Record<string, SeoMeta> = {
  '/': {
    title: 'HIMA K3 UNAIR — Kabinet Adyanala 2026 | Himpunan Mahasiswa D-IV K3 Universitas Airlangga',
    description:
      'Website resmi HIMA D-IV Keselamatan dan Kesehatan Kerja (K3) Fakultas Vokasi Universitas Airlangga — Kabinet Adyanala 2026.',
  },
  '/berita': {
    title: 'Berita & Publikasi — HIMA K3 UNAIR',
    description:
      'Arsip liputan kegiatan, publikasi keilmuan K3, prestasi mahasiswa, dan pengumuman resmi HIMA D-IV K3 Universitas Airlangga.',
  },
  '/proker': {
    title: 'Program Kerja & Agenda — HIMA K3 UNAIR',
    description:
      'Daftar program kerja dan kalender agenda resmi 7 departemen, BPH, dan DPH HIMA D-IV K3 Universitas Airlangga.',
  },
  '/pengurus': {
    title: 'Direktori Pengurus — HIMA K3 UNAIR',
    description:
      'Jajaran pengurus aktif Kabinet Adyanala 2026 Himpunan Mahasiswa D-IV K3 Universitas Airlangga.',
  },
  '/internal/bank-materi': {
    title: 'Bank Materi K3 — HIMA K3 UNAIR',
    description:
      'Akses arsip modul perkuliahan, diktat praktikum lab, dan bank soal mahasiswa D-IV K3 Universitas Airlangga per angkatan.',
  },
  '/internal/pengaduan': {
    title: 'Pengaduan & Aspirasi (JARAS & KASTRAT) — HIMA K3 UNAIR',
    description:
      'Kanal resmi penyampaian aspirasi akademik (JARAS) dan pengaduan evaluasi himpunan (KASTRAT) mahasiswa D-IV K3 UNAIR.',
  },
  '/internal/req-desain': {
    title: 'Request Desain Medinfo — HIMA K3 UNAIR',
    description:
      'Formulir pengajuan desain poster, feeds Instagram, sertifikat, dan publikasi visual Departemen Medinfo HIMA K3 UNAIR.',
  },
  '/internal/oprec': {
    title: 'Open Recruitment Pengurus — HIMA K3 UNAIR',
    description:
      'Portal pendaftaran Open Recruitment pengurus baru Himpunan Mahasiswa D-IV K3 Universitas Airlangga.',
  },
  '/eksternal/medpart': {
    title: 'Pengajuan Media Partner — HIMA K3 UNAIR',
    description:
      'Layanan kerja sama publikasi media partner resmi Departemen Media & Informasi HIMA K3 UNAIR.',
  },
  '/eksternal/stuban': {
    title: 'Pengajuan Studi Banding (WRP) — HIMA K3 UNAIR',
    description:
      'Formulir pengajuan kunjungan resmi dan studi banding organisasi bersama HIMA D-IV K3 Universitas Airlangga.',
  },
  '/cek-status': {
    title: 'Cek Status Tiket Layanan — HIMA K3 UNAIR',
    description:
      'Lacak progres pengajuan Media Partner, Request Desain, JARAS, KASTRAT, dan Studi Banding HIMA K3 UNAIR secara real-time.',
  },
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoManager() {
  const { pathname } = useLocation();
  const { news } = useApp();

  useEffect(() => {
    const isAdmin = pathname.startsWith('/admin');
    let meta: SeoMeta;

    if (isAdmin) {
      meta = {
        title: 'Portal Admin — HIMA K3 UNAIR',
        description: 'Dashboard administrasi internal HIMA K3 UNAIR.',
        noindex: true,
      };
    } else if (pathname.startsWith('/berita/')) {
      const slug = pathname.replace('/berita/', '');
      const article = news.find((n) => n.slug === slug);
      meta = article
        ? {
            title: `${article.title} — HIMA K3 UNAIR`,
            description: article.excerpt || `Berita resmi ${article.title} dari HIMA K3 UNAIR.`,
          }
        : {
            title: 'Berita & Publikasi — HIMA K3 UNAIR',
            description: 'Kabar terbaru, dokumentasi kegiatan, dan publikasi resmi HIMA K3 UNAIR.',
          };
    } else {
      meta = ROUTE_META[pathname] ?? ROUTE_META['/'];
    }

    const canonicalUrl = `${SITE_ORIGIN}${pathname === '/' ? '/' : pathname}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', meta.noindex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertCanonical(canonicalUrl);
  }, [pathname, news]);

  return null;
}
