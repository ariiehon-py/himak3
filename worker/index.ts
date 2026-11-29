interface Env {
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  TELEGRAM_TOPIC_MEDINFO?: string;
  TELEGRAM_TOPIC_HUBLU?: string;
  TELEGRAM_TOPIC_DPH?: string;
  TELEGRAM_TOPIC_PSDM?: string;
}

interface NotifyPayload {
  kind: 'ticket' | 'oprec';
  type?: 'DES' | 'MP' | 'JRS' | 'KST' | 'STB';
  code?: string;
  title?: string;
  requester?: string;
  organization?: string;
  whatsapp?: string;
  instagram?: string;
  targetDate?: string;
  targetTime?: string;
  format?: string;
  driveLink?: string;
  details?: Record<string, string>;
  name?: string;
  nim?: string;
  angkatan?: string;
  pilihan1?: string;
  pilihan2?: string;
  cvLink?: string;
}

function esc(val?: string): string {
  if (!val) return '—';
  return val.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function resolveTopicId(payload: NotifyPayload, env: Env): number | undefined {
  let raw: string | undefined;
  if (payload.kind === 'oprec') {
    raw = env.TELEGRAM_TOPIC_PSDM;
  } else {
    switch (payload.type) {
      case 'MP':
      case 'DES':
        raw = env.TELEGRAM_TOPIC_MEDINFO;
        break;
      case 'JRS':
      case 'STB':
        raw = env.TELEGRAM_TOPIC_HUBLU;
        break;
      case 'KST':
        raw = env.TELEGRAM_TOPIC_DPH;
        break;
    }
  }
  const num = Number(raw);
  return Number.isFinite(num) && num > 0 ? num : undefined;
}

function buildMessage(payload: NotifyPayload): string {
  if (payload.kind === 'oprec') {
    return [
      `<b>[OPREC PENGURUS BARU]</b>`,
      ``,
      `<b>Nama:</b> ${esc(payload.name)}`,
      `<b>NIM / Angkatan:</b> ${esc(payload.nim)} (${esc(payload.angkatan)})`,
      `<b>WhatsApp:</b> ${esc(payload.whatsapp)}`,
      `<b>Pilihan 1:</b> ${esc(payload.pilihan1)}`,
      `<b>Pilihan 2:</b> ${esc(payload.pilihan2)}`,
      `<b>Berkas Drive:</b> ${esc(payload.cvLink)}`,
      ``,
      `🔗 <a href="https://hima.k3unair.com/admin/oprec">Buka Portal Oprec Admin</a>`,
    ].join('\n');
  }

  const labelMap: Record<string, string> = {
    MP: 'PENGAJUAN MEDIA PARTNER',
    DES: 'REQUEST DESAIN MEDINFO',
    JRS: 'ASPIRASI JARAS (HUBLU)',
    KST: 'PENGADUAN KASTRAT (DPH)',
    STB: 'PENGAJUAN STUDI BANDING (WRP)',
  };
  const header = labelMap[payload.type || ''] || 'TIKET LAYANAN BARU';

  const lines = [
    `<b>[${header}]</b> · <code>${esc(payload.code)}</code>`,
    ``,
    `<b>Judul:</b> ${esc(payload.title)}`,
    `<b>Pengaju:</b> ${esc(payload.requester)}`,
    `<b>Instansi/Unit:</b> ${esc(payload.organization)}`,
  ];

  if (payload.whatsapp) lines.push(`<b>WhatsApp:</b> ${esc(payload.whatsapp)}`);
  if (payload.instagram) lines.push(`<b>Instagram:</b> ${esc(payload.instagram)}`);
  if (payload.targetDate) {
    lines.push(
      `<b>Jadwal/Target:</b> ${esc(payload.targetDate)}${payload.targetTime ? ` (${esc(payload.targetTime)})` : ''}`
    );
  }
  if (payload.format) lines.push(`<b>Format:</b> ${esc(payload.format)}`);
  if (payload.driveLink) lines.push(`<b>Tautan Berkas:</b> ${esc(payload.driveLink)}`);

  if (payload.details) {
    for (const [k, v] of Object.entries(payload.details)) {
      if (v && v.trim()) {
        const shortVal = v.length > 260 ? `${v.slice(0, 260)}...` : v;
        lines.push(`<b>${esc(k)}:</b> ${esc(shortVal)}`);
      }
    }
  }

  lines.push(``, `🔗 <a href="https://hima.k3unair.com/admin/layanan">Kelola di Portal Admin</a>`);
  return lines.join('\n');
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/notify' && request.method === 'POST') {
      if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
        return new Response(
          JSON.stringify({ ok: false, error: 'Telegram env vars not configured' }),
          { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
      }

      try {
        const payload = (await request.json()) as NotifyPayload;
        const text = buildMessage(payload);
        const threadId = resolveTopicId(payload, env);

        const body: Record<string, unknown> = {
          chat_id: env.TELEGRAM_CHAT_ID,
          text,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        };
        if (threadId) {
          body.message_thread_id = threadId;
        }

        const tgRes = await fetch(
          `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          }
        );

        const tgJson = await tgRes.json();
        return new Response(JSON.stringify(tgJson), {
          status: tgRes.ok ? 200 : 502,
          headers: { 'Content-Type': 'application/json' },
        });
      } catch (err) {
        return new Response(JSON.stringify({ ok: false, error: String(err) }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    }

    return new Response('Not Found', { status: 404 });
  },
};
