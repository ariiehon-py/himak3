import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle, UploadSimple } from '@phosphor-icons/react';
import { useApp } from '../../context/AppContext';
import { compressImageToDataUrl } from '../../lib/compressImage';
import { sanitizeArticleHtml, stripHtmlToText } from '../../lib/sanitizeHtml';
import type { NewsArticle } from '../../types';

function articleToInitialHtml(article?: NewsArticle): string {
  if (!article) return '<p></p>';
  if (article.contentHtml) return article.contentHtml;
  const parts = article.paragraphs.map((p) => `<p>${p}</p>`);
  if (article.quote) {
    const authorHtml = article.quoteAuthor ? `<footer>— ${article.quoteAuthor}</footer>` : '';
    parts.push(`<blockquote><p>“${article.quote}”</p>${authorHtml}</blockquote>`);
  }
  return parts.join('') || '<p></p>';
}

export function AdminBeritaEditorPage() {
  const { id } = useParams();
  const { news, saveNewsArticle } = useApp();
  const navigate = useNavigate();

  const existing = id ? news.find((n) => n.id === id) : undefined;
  const isEditing = Boolean(existing);

  const [title, setTitle] = useState(existing?.title ?? '');
  const [category, setCategory] = useState<NewsArticle['category']>(existing?.category ?? 'Kegiatan');
  const [department, setDepartment] = useState(existing?.department ?? 'Ilpres · Medinfo');
  const [author, setAuthor] = useState(existing?.author ?? 'Tim Medinfo · Kabinet Adyanala 2026');
  const [excerpt, setExcerpt] = useState(existing?.excerpt ?? '');
  const [coverUrl, setCoverUrl] = useState(existing?.coverUrl ?? '/images/kabinet.jpeg');
  const [status, setStatus] = useState<NewsArticle['status']>(existing?.status ?? 'Terbit Publik');
  const [highlighted, setHighlighted] = useState(existing?.highlighted ?? true);
  const [contentHtml, setContentHtml] = useState(() => articleToInitialHtml(existing));
  const [previewMode, setPreviewMode] = useState(false);
  const [publishedSlug, setPublishedSlug] = useState('');
  const [uploadingCover, setUploadingCover] = useState(false);
  const [coverInfo, setCoverInfo] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  // Quote inserter state
  const [showQuoteBox, setShowQuoteBox] = useState(false);
  const [quoteText, setQuoteText] = useState('');
  const [quoteAuthor, setQuoteAuthor] = useState('');

  // Link inserter state
  const [showLinkBox, setShowLinkBox] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');

  const editorRef = useRef<HTMLDivElement>(null);
  const savedRangeRef = useRef<Range | null>(null);

  // Sync initial HTML into contentEditable on mount or when toggling back from preview
  useEffect(() => {
    if (!previewMode && editorRef.current && editorRef.current.innerHTML !== contentHtml) {
      editorRef.current.innerHTML = contentHtml;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [previewMode]);

  const slug =
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-') || 'artikel-baru-hima-k3';

  const captureSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editorRef.current?.contains(sel.anchorNode)) {
      savedRangeRef.current = sel.getRangeAt(0).cloneRange();
    }
  };

  const restoreSelection = () => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    const sel = window.getSelection();
    if (sel && savedRangeRef.current) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    }
  };

  const syncFromEditor = () => {
    if (editorRef.current) {
      setContentHtml(editorRef.current.innerHTML);
    }
  };

  const execCmd = (command: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    syncFromEditor();
  };

  const insertQuoteBlock = (position: 'cursor' | 'top' | 'bottom') => {
    const cleanQuote = quoteText.trim();
    if (!cleanQuote) return;
    const escapedQuote = cleanQuote.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const escapedAuthor = quoteAuthor.trim().replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const authorPart = escapedAuthor ? `<footer>— ${escapedAuthor}</footer>` : '';
    const blockHtml = `<blockquote><p>“${escapedQuote}”</p>${authorPart}</blockquote><p><br></p>`;

    const el = editorRef.current;
    if (el) {
      if (position === 'top') {
        el.innerHTML = blockHtml + el.innerHTML;
      } else if (position === 'bottom') {
        el.innerHTML = el.innerHTML + blockHtml;
      } else {
        restoreSelection();
        document.execCommand('insertHTML', false, blockHtml);
      }
      setContentHtml(el.innerHTML);
    }
    setQuoteText('');
    setQuoteAuthor('');
    setShowQuoteBox(false);
  };

  const applyLink = () => {
    const cleanUrl = linkUrl.trim();
    if (!cleanUrl) return;
    const href = /^https?:\/\//i.test(cleanUrl) ? cleanUrl : `https://${cleanUrl}`;
    restoreSelection();
    document.execCommand('createLink', false, href);
    syncFromEditor();
    setLinkUrl('');
    setShowLinkBox(false);
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSaveError('');
    setUploadingCover(true);
    setCoverInfo('Mengompres foto agar cepat dimuat...');
    try {
      const compressed = await compressImageToDataUrl(file, {
        maxWidth: 1280,
        maxHeight: 960,
        maxBytes: 420_000,
      });
      setCoverUrl(compressed);
      const kb = Math.round((compressed.length * 0.75) / 1024);
      setCoverInfo(`Foto siap (~${kb} KB · HD)`);
    } catch (err) {
      setCoverInfo('');
      setSaveError(
        err instanceof Error ? err.message : 'Gagal memproses foto cover. Coba file JPG/PNG lain.'
      );
    } finally {
      setUploadingCover(false);
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || uploadingCover) return;
    setSaveError('');
    setSaving(true);

    try {
      const rawHtml = editorRef.current ? editorRef.current.innerHTML : contentHtml;
      const cleanHtml = sanitizeArticleHtml(rawHtml);
      const plainText = stripHtmlToText(cleanHtml);

      const today = new Date();
      const months = [
        'Januari',
        'Februari',
        'Maret',
        'April',
        'Mei',
        'Juni',
        'Juli',
        'Agustus',
        'September',
        'Oktober',
        'November',
        'Desember',
      ];
      const dateStr =
        existing?.date ?? `${today.getDate()} ${months[today.getMonth()]} ${today.getFullYear()}`;

      const article: NewsArticle = {
        id: existing?.id ?? `news-${Date.now()}`,
        slug,
        title: title.trim() || 'Artikel Baru HIMA K3 UNAIR',
        category,
        department,
        author,
        date: dateStr,
        excerpt: excerpt.trim() || plainText.slice(0, 150) || 'Berita terbaru HIMA K3 UNAIR.',
        coverUrl,
        paragraphs: plainText ? [plainText] : ['Isi artikel HIMA K3 UNAIR.'],
        contentHtml: cleanHtml || '<p>Isi artikel HIMA K3 UNAIR.</p>',
        status,
        highlighted,
      };

      await saveNewsArticle(article);
      setPublishedSlug(article.slug);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setSaveError(`Gagal menerbitkan berita: ${msg}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handlePublish} className="grid min-h-screen xl:grid-cols-12">
      {/* Center Rich Text Workspace */}
      <div className="space-y-5 border-r border-[#E4E4E7] bg-white p-6 lg:p-9 xl:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/admin/konten"
              className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#52525B] hover:text-[#0D0D0F]"
            >
              <ArrowLeft size={14} />
              <span>Konten</span>
            </Link>
            <span className="text-[#E4E4E7]">/</span>
            <p className="text-[12px] font-medium text-[#52525B]">
              {isEditing ? 'Edit Artikel Berita' : 'Buat Artikel Baru'} · ● {status.toUpperCase()}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            {publishedSlug && (
              <button
                type="button"
                onClick={() => navigate(`/berita/${publishedSlug}`)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-brand-primary px-4 py-2 text-[12px] font-semibold text-brand-primary"
              >
                <CheckCircle size={14} weight="fill" />
                <span>Lihat Artikel Live ↗</span>
              </button>
            )}
            <button
              type="submit"
              disabled={saving || uploadingCover}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0D0D0F] px-5 py-2 text-[12px] font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>
                {saving
                  ? 'Menyimpan...'
                  : uploadingCover
                    ? 'Memproses Foto...'
                    : isEditing
                      ? 'Simpan Perubahan'
                      : 'Terbitkan Berita'}
              </span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        {saveError && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[12px] font-medium text-red-700"
          >
            {saveError}
          </div>
        )}

        {/* Cover Image 16:9 Dropzone */}
        <label className="relative flex h-48 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] text-center">
          {coverUrl && (
            <img
              src={coverUrl}
              alt="Cover preview"
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
          )}
          <div className="relative z-10 flex flex-col items-center px-4">
            <UploadSimple size={22} className="text-[#0D0D0F]" />
            <p className="mt-1.5 text-[14px] font-semibold text-[#0D0D0F]">
              Unggah Foto Cover Berita (16:9 · HD)
            </p>
            <p className="text-[12px] text-[#52525B]">
              {coverInfo || 'Klik untuk memilih PNG/JPG/WebP (otomatis dikompres agar cepat)'}
            </p>
          </div>
          <input type="file" accept="image/*" onChange={handleCoverUpload} className="hidden" />
        </label>

        {/* Headline */}
        <div>
          <label htmlFor="berita-title" className="sr-only">
            Judul artikel berita
          </label>
          <input
            id="berita-title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Tulis judul artikel berita di sini..."
            className="w-full border-b border-[#E4E4E7] pb-3 text-[26px] font-semibold tracking-[-0.06em] text-[#0D0D0F] placeholder:text-[#71717A] focus:border-brand-primary focus:outline-none sm:text-[32px]"
          />
        </div>

        {/* Rich Text Formatting Toolbar */}
        <div className="rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1">
              {[
                { label: 'B', title: 'Tebal (Bold)', cmd: 'bold', cls: 'font-bold' },
                { label: 'I', title: 'Miring (Italic)', cmd: 'italic', cls: 'italic' },
                { label: 'U', title: 'Garis Bawah (Underline)', cmd: 'underline', cls: 'underline' },
                { label: 'S', title: 'Coret (Strikethrough)', cmd: 'strikeThrough', cls: 'line-through' },
              ].map((btn) => (
                <button
                  key={btn.cmd}
                  type="button"
                  title={btn.title}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => execCmd(btn.cmd)}
                  disabled={previewMode}
                  className={`flex h-8 min-w-[32px] cursor-pointer items-center justify-center rounded-lg px-2 text-[13px] text-[#0D0D0F] transition-colors hover:bg-white disabled:opacity-40 ${btn.cls}`}
                >
                  {btn.label}
                </button>
              ))}

              <span className="mx-1 h-5 w-px bg-[#E4E4E7]" />

              <button
                type="button"
                title="Subjudul H2"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => execCmd('formatBlock', 'H2')}
                disabled={previewMode}
                className="flex h-8 cursor-pointer items-center rounded-lg px-2.5 text-[12px] font-semibold text-[#0D0D0F] hover:bg-white disabled:opacity-40"
              >
                H2
              </button>
              <button
                type="button"
                title="Subjudul H3"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => execCmd('formatBlock', 'H3')}
                disabled={previewMode}
                className="flex h-8 cursor-pointer items-center rounded-lg px-2.5 text-[12px] font-semibold text-[#0D0D0F] hover:bg-white disabled:opacity-40"
              >
                H3
              </button>
              <button
                type="button"
                title="Paragraf Biasa"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => execCmd('formatBlock', 'P')}
                disabled={previewMode}
                className="flex h-8 cursor-pointer items-center rounded-lg px-2.5 text-[12px] font-medium text-[#52525B] hover:bg-white disabled:opacity-40"
              >
                P
              </button>

              <span className="mx-1 h-5 w-px bg-[#E4E4E7]" />

              {[
                { label: 'Kiri', title: 'Rata Kiri (Align Left)', cmd: 'justifyLeft' },
                { label: 'Tengah', title: 'Rata Tengah (Align Center)', cmd: 'justifyCenter' },
                { label: 'Kanan', title: 'Rata Kanan (Align Right)', cmd: 'justifyRight' },
                { label: 'Justify', title: 'Rata Kanan-Kiri (Justify)', cmd: 'justifyFull' },
              ].map((btn) => (
                <button
                  key={btn.cmd}
                  type="button"
                  title={btn.title}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => execCmd(btn.cmd)}
                  disabled={previewMode}
                  className="flex h-8 cursor-pointer items-center rounded-lg px-2 text-[11px] font-semibold text-[#0D0D0F] transition-colors hover:bg-white disabled:opacity-40"
                >
                  {btn.label}
                </button>
              ))}

              <span className="mx-1 h-5 w-px bg-[#E4E4E7]" />

              <button
                type="button"
                title="Daftar Poin (Bullet List)"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => execCmd('insertUnorderedList')}
                disabled={previewMode}
                className="flex h-8 cursor-pointer items-center rounded-lg px-2.5 text-[12px] font-medium text-[#0D0D0F] hover:bg-white disabled:opacity-40"
              >
                • List
              </button>
              <button
                type="button"
                title="Daftar Bernomor (Numbered List)"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => execCmd('insertOrderedList')}
                disabled={previewMode}
                className="flex h-8 cursor-pointer items-center rounded-lg px-2.5 text-[12px] font-medium text-[#0D0D0F] hover:bg-white disabled:opacity-40"
              >
                1. List
              </button>
              <button
                type="button"
                title="Hapus Format Teks"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => execCmd('removeFormat')}
                disabled={previewMode}
                className="flex h-8 cursor-pointer items-center rounded-lg px-2 text-[11px] font-medium text-[#52525B] hover:bg-white disabled:opacity-40"
              >
                Reset
              </button>

              <span className="mx-1 h-5 w-px bg-[#E4E4E7]" />

              <button
                type="button"
                title="Sisipkan Tautan"
                onMouseDown={(e) => {
                  e.preventDefault();
                  captureSelection();
                }}
                onClick={() => {
                  setShowLinkBox((v) => !v);
                  setShowQuoteBox(false);
                }}
                disabled={previewMode}
                className={`flex h-8 cursor-pointer items-center rounded-lg px-2.5 text-[12px] font-medium transition-colors disabled:opacity-40 ${
                  showLinkBox ? 'bg-[#0D0D0F] text-white' : 'text-[#0D0D0F] hover:bg-white'
                }`}
              >
                Link
              </button>

              <button
                type="button"
                title="Sisipkan Blok Kutipan di mana saja"
                onMouseDown={(e) => {
                  e.preventDefault();
                  captureSelection();
                }}
                onClick={() => {
                  setShowQuoteBox((v) => !v);
                  setShowLinkBox(false);
                }}
                disabled={previewMode}
                className={`flex h-8 cursor-pointer items-center gap-1 rounded-lg px-3 text-[12px] font-semibold transition-colors disabled:opacity-40 ${
                  showQuoteBox
                    ? 'bg-brand-primary text-white'
                    : 'bg-white text-[#0D0D0F] hover:bg-[#E4E4E7]/70'
                }`}
              >
                <span>“</span>
                <span>Kutipan</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                if (!previewMode) syncFromEditor();
                setPreviewMode((v) => !v);
              }}
              className="cursor-pointer rounded-full border border-[#E4E4E7] bg-white px-3.5 py-1 text-[12px] font-semibold text-[#0D0D0F] hover:bg-[#E4E4E7]/50"
            >
              {previewMode ? 'Kembali ke Editor' : 'Pratinjau'}
            </button>
          </div>

          {/* Inline Link Inserter */}
          {showLinkBox && !previewMode && (
            <div className="mt-2 flex flex-wrap items-center gap-2 rounded-xl border border-[#E4E4E7] bg-white p-3">
              <input
                type="url"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://..."
                className="h-9 flex-1 rounded-lg border border-[#E4E4E7] px-3 text-[12px] focus:border-brand-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={applyLink}
                className="h-9 cursor-pointer rounded-full bg-[#0D0D0F] px-4 text-[12px] font-semibold text-white"
              >
                Pasang Link
              </button>
            </div>
          )}

          {/* Flexible Quote Inserter (Top / Cursor / Bottom) */}
          {showQuoteBox && !previewMode && (
            <div className="mt-2 space-y-2.5 rounded-xl border border-[#E4E4E7] bg-white p-4">
              <p className="text-[11px] font-semibold uppercase text-[#52525B]">
                SISIPKAN BLOK KUTIPAN (BEBAS DI ATAS, TENGAH / POSISI KURSOR, ATAU BAWAH)
              </p>
              <textarea
                rows={2}
                value={quoteText}
                onChange={(e) => setQuoteText(e.target.value)}
                placeholder="Tulis kalimat kutipan narasumber..."
                className="w-full rounded-lg border border-[#E4E4E7] p-2.5 text-[13px] text-[#0D0D0F] focus:border-brand-primary focus:outline-none"
              />
              <input
                value={quoteAuthor}
                onChange={(e) => setQuoteAuthor(e.target.value)}
                placeholder="Nama & Jabatan Narasumber (opsional)"
                className="h-9 w-full rounded-lg border border-[#E4E4E7] px-3 text-[12px] text-[#0D0D0F] focus:border-brand-primary focus:outline-none"
              />
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => insertQuoteBlock('cursor')}
                  className="cursor-pointer rounded-full bg-[#0D0D0F] px-4 py-1.5 text-[12px] font-semibold text-white hover:opacity-90"
                >
                  Sisipkan di Posisi Kursor
                </button>
                <button
                  type="button"
                  onClick={() => insertQuoteBlock('top')}
                  className="cursor-pointer rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-3.5 py-1.5 text-[12px] font-medium text-[#0D0D0F] hover:bg-[#E4E4E7]/70"
                >
                  Taruh di Awal Artikel
                </button>
                <button
                  type="button"
                  onClick={() => insertQuoteBlock('bottom')}
                  className="cursor-pointer rounded-full border border-[#E4E4E7] bg-[#F5F5F5] px-3.5 py-1.5 text-[12px] font-medium text-[#0D0D0F] hover:bg-[#E4E4E7]/70"
                >
                  Taruh di Akhir Artikel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Rich Text Canvas / Live Preview */}
        {previewMode ? (
          <div className="min-h-[340px] rounded-2xl border border-[#E4E4E7] bg-white p-6">
            <p className="mb-4 text-[11px] font-semibold uppercase text-brand-primary">
              PRATINJAU TAMPILAN PUBLIK
            </p>
            <div
              className="article-prose"
              dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(contentHtml) }}
            />
          </div>
        ) : (
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={syncFromEditor}
            onBlur={captureSelection}
            onKeyUp={captureSelection}
            onMouseUp={captureSelection}
            aria-label="Isi artikel berita"
            data-placeholder="Tuliskan isi lengkap berita di sini. Sorot teks untuk Bold/Italic/Underline, atau klik tombol Kutipan untuk menyisipkan kutipan di posisi kursor..."
            className="article-prose min-h-[340px] w-full rounded-2xl border border-[#E4E4E7] bg-white p-6 focus:border-brand-primary focus:outline-none"
          />
        )}
      </div>

      {/* Right Panel: Publishing & SEO Settings */}
      <aside className="space-y-4 bg-[#F5F5F5] p-6 xl:col-span-4">
        <h2 className="text-[16px] font-semibold text-[#0D0D0F]">Pengaturan Publikasi</h2>

        <div className="space-y-3 rounded-xl border border-[#E4E4E7] bg-white p-4">
          <label htmlFor="berita-status" className="block text-[11px] font-semibold uppercase text-[#52525B]">
            STATUS & URL SLUG
          </label>
          <select
            id="berita-status"
            value={status}
            onChange={(e) => setStatus(e.target.value as NewsArticle['status'])}
            className="h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] focus:border-brand-primary focus:outline-none"
          >
            <option>Terbit Publik</option>
            <option>Draft</option>
            <option>Terjadwal</option>
          </select>
          <p className="truncate text-[11px] text-[#52525B]">URL: /berita/{slug}</p>
        </div>

        <div className="space-y-3 rounded-xl border border-[#E4E4E7] bg-white p-4">
          <label htmlFor="berita-category" className="block text-[11px] font-semibold uppercase text-[#52525B]">
            KATEGORI & DEPARTEMEN
          </label>
          <select
            id="berita-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as NewsArticle['category'])}
            className="h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] focus:border-brand-primary focus:outline-none"
          >
            <option>Kegiatan</option>
            <option>Keilmuan</option>
            <option>Prestasi</option>
            <option>Pengumuman</option>
          </select>
          <input
            aria-label="Departemen terkait"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder="Departemen terkait"
            className="h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
          />
          <input
            aria-label="Penulis"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Penulis"
            className="h-10 w-full rounded-[10px] border border-[#E4E4E7] px-3 text-[13px] focus:border-brand-primary focus:outline-none"
          />
        </div>

        <div className="space-y-3 rounded-xl border border-[#E4E4E7] bg-white p-4">
          <label htmlFor="berita-excerpt" className="block text-[11px] font-semibold uppercase text-[#52525B]">
            RINGKASAN ARTIKEL (CARD BERANDA)
          </label>
          <textarea
            id="berita-excerpt"
            rows={3}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Ringkasan singkat 1–2 kalimat untuk ditampilkan di kartu Beranda..."
            className="w-full rounded-[10px] border border-[#E4E4E7] p-3 text-[12px] focus:border-brand-primary focus:outline-none"
          />
          <label className="flex cursor-pointer items-center gap-2 text-[12px] font-semibold text-brand-primary">
            <input
              type="checkbox"
              checked={highlighted}
              onChange={(e) => setHighlighted(e.target.checked)}
              className="accent-brand-primary"
            />
            <span>Tampilkan di Highlight Beranda</span>
          </label>
        </div>
      </aside>
    </form>
  );
}
