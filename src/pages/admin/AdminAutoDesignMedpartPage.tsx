import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  CheckCircle,
  Copy,
  DownloadSimple,
  UploadSimple,
} from '@phosphor-icons/react';
import { useApp } from '../../context/AppContext';

const TEMPLATE_COUNT = 12;

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.toUpperCase().trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 2);
}

export function AdminAutoDesignMedpartPage() {
  const { tickets, updateTicket } = useApp();
  const [params] = useSearchParams();
  const mpTickets = tickets.filter((t) => t.type === 'MP');

  const initialTicketId = params.get('ticket') || mpTickets[0]?.id || '';
  const [selectedId, setSelectedId] = useState(initialTicketId);
  const selected = mpTickets.find((t) => t.id === selectedId) ?? mpTickets[0] ?? null;

  const [templateNum, setTemplateNum] = useState(1);
  const [titleOverride, setTitleOverride] = useState(selected?.title ?? 'NATIONAL SAFETY COMPETITION 2026');
  const [posterSrc, setPosterSrc] = useState(selected?.posterDataUrl || '/images/kabinet.jpeg');
  const [posterZoom, setPosterZoom] = useState(100);
  const [showShadow, setShowShadow] = useState(true);
  const [copied, setCopied] = useState(false);
  const [approvedMsg, setApprovedMsg] = useState('');

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleSelectTicket = (tk: (typeof mpTickets)[number]) => {
    setSelectedId(tk.id);
    setTitleOverride(tk.title);
    setPosterSrc(tk.posterDataUrl || '/images/kabinet.jpeg');
  };

  // Real HTML5 Canvas Renderer (1080 x 1350) using actual 1.png..12.png + Fredoka Bold
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;

    const loadImg = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });

    const render = async () => {
      try {
        await document.fonts.ready;
      } catch {
        // ignore font loading race
      }

      try {
        const bg = await loadImg(`/templates/medpart/${templateNum}.png`);
        if (cancelled) return;

        ctx.clearRect(0, 0, 1080, 1350);
        ctx.drawImage(bg, 0, 0, 1080, 1350);

        // 1. Draw Event Title on the tilted ribbon (exact geometry from Contoh/1.png)
        ctx.save();
        ctx.translate(540, 344);
        ctx.rotate((-1.6 * Math.PI) / 180);
        ctx.font = '700 36px "Fredoka", "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round';

        const lines = wrapLines(ctx, titleOverride || 'INFO EVENT HIMA K3 UNAIR', 740);
        const lineHeight = 40;
        const startY = lines.length === 2 ? -lineHeight / 2 : 0;

        lines.forEach((line, i) => {
          const y = startY + i * lineHeight;
          ctx.lineWidth = 8;
          ctx.strokeStyle = '#3B2314';
          ctx.strokeText(line, 0, y);
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(line, 0, y);
        });
        ctx.restore();

        // 2. Draw Uploaded Poster HD centered inside the template frame
        if (posterSrc) {
          const poster = await loadImg(posterSrc);
          if (cancelled) return;

          const boxW = 560 * (posterZoom / 100);
          const boxH = 770 * (posterZoom / 100);
          const ratio = Math.min(boxW / poster.width, boxH / poster.height);
          const drawW = poster.width * ratio;
          const drawH = poster.height * ratio;
          const drawX = (1080 - drawW) / 2 + 12;
          const drawY = 432 + (780 - drawH) / 2;

          ctx.save();
          if (showShadow) {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
            ctx.shadowBlur = 28;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 12;
          }
          ctx.drawImage(poster, drawX, drawY, drawW, drawH);
          ctx.restore();
        }
      } catch {
        // fallback if image fails
      }
    };

    render();
    return () => {
      cancelled = true;
    };
  }, [templateNum, titleOverride, posterSrc, posterZoom, showShadow]);

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    const safeName = (selected?.code || 'MP-AUTO').replace('#', '');
    link.download = `HIMAK3_Medpart_${safeName}_T${templateNum}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleUploadCustomPoster = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPosterSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApproveAndSchedule = () => {
    if (!selected) return;
    updateTicket(selected.id, {
      status: 'Selesai',
      adminNote: `Desain Feeds Medpart selesai dirender (Template #${templateNum}) & dijadwalkan tayang ${selected.targetDate ?? ''}.`,
    });
    setApprovedMsg(`${selected.code} disetujui & dijadwalkan tayang ✓`);
    setTimeout(() => setApprovedMsg(''), 3500);
  };

  return (
    <div className="grid min-h-screen xl:grid-cols-12">
      {/* Left Panel: Queue & Controls */}
      <div className="border-r border-[#E4E4E7] bg-white p-6 xl:col-span-5">
        <h1 className="text-[22px] font-semibold text-[#0D0D0F]">Auto-Design Feeds Medpart</h1>
        <p className="mt-1 text-[12px] text-[#52525B]">
          Poster & judul dari form Medpart otomatis dirender ke 12 template resmi HIMA K3 (`1080×1350`).
        </p>

        <p className="mt-5 text-[11px] font-semibold uppercase text-[#A1A1AA]">
          ANTREAN MEDPART MASUK ({mpTickets.length} SIAP RENDER)
        </p>
        <div className="mt-2.5 space-y-2.5">
          {mpTickets.map((tk) => {
            const active = selected?.id === tk.id;
            return (
              <button
                key={tk.id}
                type="button"
                onClick={() => handleSelectTicket(tk)}
                className={`w-full cursor-pointer rounded-xl p-3.5 text-left transition-all ${
                  active
                    ? 'border border-brand-accent bg-[#0E0E10] text-white'
                    : 'border border-[#E4E4E7] bg-[#F5F5F5] text-[#0D0D0F] hover:bg-white'
                }`}
              >
                <p
                  className="text-[11px] font-semibold uppercase"
                  style={{ color: active ? 'var(--brand-accent)' : 'var(--brand-primary)' }}
                >
                  ● {tk.code} · {tk.status} · {tk.targetDate || 'Menyesuaikan'}
                </p>
                <p className="mt-1 truncate text-[13px] font-semibold">{tk.title}</p>
                <p className={`text-[11px] ${active ? 'text-[#A1A1AA]' : 'text-[#52525B]'}`}>
                  {tk.organization} · {tk.instagram || '@himak3unair'}
                </p>
              </button>
            );
          })}
        </div>

        {/* Template & Title Controls */}
        <div className="mt-6 space-y-4 rounded-2xl border border-[#E4E4E7] bg-[#F5F5F5] p-4">
          <p className="text-[11px] font-semibold uppercase text-[#71717A]">
            PENGATURAN TEMPLATE OTOMATIS
          </p>

          <div>
            <label className="block text-[12px] font-semibold text-[#0D0D0F]" htmlFor="adminautodesignmedpartpage-field-1">
              Pilih Variasi Template (1–12)
            </label>
            <div className="mt-2 grid grid-cols-6 gap-1.5">
              {Array.from({ length: TEMPLATE_COUNT }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setTemplateNum(num)}
                  className={`cursor-pointer rounded-lg py-1.5 text-[12px] font-semibold transition-colors ${
                    templateNum === num
                      ? 'bg-[#0E0E10] text-white'
                      : 'border border-[#E4E4E7] bg-white text-[#52525B] hover:border-brand-primary'
                  }`}
                >
                  #{num}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-[#0D0D0F]">
              Teks Judul Ribbon (Font Fredoka Bold)
            </label>
            <input id="adminautodesignmedpartpage-field-1"
              value={titleOverride}
              onChange={(e) => setTitleOverride(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3 text-[13px] focus:border-brand-primary focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[12px] font-semibold text-[#0D0D0F]">
              <span>Ukuran Poster ({posterZoom}%)</span>
              <label className="inline-flex cursor-pointer items-center gap-1 text-brand-primary hover:underline">
                <UploadSimple size={14} />
                <span>Ganti Poster</span>
                <input type="file" accept="image/*" onChange={handleUploadCustomPoster} className="hidden" />
              </label>
            </div>
            <input
              type="range"
              min={75}
              max={115}
              value={posterZoom}
              onChange={(e) => setPosterZoom(Number(e.target.value))}
              className="mt-2 w-full accent-[#0284C7]"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-[12px] font-medium text-[#0D0D0F]">
            <input
              type="checkbox"
              checked={showShadow}
              onChange={(e) => setShowShadow(e.target.checked)}
              className="accent-[#0284C7]"
            />
            <span>Aktifkan Drop Shadow Poster</span>
          </label>
        </div>
      </div>

      {/* Right Obsidian Studio Stage */}
      <div className="flex flex-col justify-between bg-[#0E0E10] p-6 text-white lg:p-8 xl:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className="text-[11px] font-semibold uppercase"
            style={{ color: 'var(--brand-accent)' }}
          >
            ● LIVE AUTO-RENDER · TEMPLATE #{templateNum} (1080×1350)
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(selected?.caption || '');
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#27272A] bg-[#161618] px-3.5 py-2 text-[12px] font-medium text-white hover:border-[#52525B]"
            >
              <Copy size={14} />
              <span>{copied ? 'Caption Disalin ✓' : 'Salin Caption'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#27272A] bg-[#161618] px-3.5 py-2 text-[12px] font-medium text-white hover:border-brand-accent"
            >
              <DownloadSimple size={14} />
              <span>Unduh PNG</span>
            </button>

            <button
              type="button"
              onClick={handleApproveAndSchedule}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-[#0D0D0F] hover:opacity-90"
            >
              <span>Setujui & Jadwalkan</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        {approvedMsg && (
          <div className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#161618] py-2 text-[12px] text-brand-accent">
            <CheckCircle size={15} weight="fill" />
            <span>{approvedMsg}</span>
          </div>
        )}

        <div className="my-6 flex flex-1 items-center justify-center">
          <canvas
            ref={canvasRef}
            width={1080}
            height={1350}
            className="max-h-[620px] w-auto rounded-2xl border border-[#27272A] shadow-2xl"
          />
        </div>

        <div className="mx-auto rounded-full border border-[#27272A] bg-[#161618] px-5 py-2 text-[11px] text-[#A1A1AA]">
          Output HD 1080×1350 px (4:5 Instagram Feed) · Font Fredoka Bold · Siap Unggah
        </div>
      </div>
    </div>
  );
}
