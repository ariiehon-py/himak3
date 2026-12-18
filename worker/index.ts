interface AssetsBinding {
  fetch(input: Request | string, init?: RequestInit): Promise<Response>;
}

interface Env {
  ASSETS?: AssetsBinding;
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

interface FirestoreNewsDoc {
  fields?: {
    slug?: { stringValue?: string };
    title?: { stringValue?: string };
    excerpt?: { stringValue?: string };
    coverUrl?: { stringValue?: string };
    status?: { stringValue?: string };
  };
  updateTime?: string;
}

const SITE_ORIGIN = 'https://hima.k3unair.com';
const FIRESTORE_NEWS_API =
  'https://firestore.googleapis.com/v1/projects/inspeksi-341a8/databases/(default)/documents/news?pageSize=100';

const STATIC_SITEMAP_PATHS: { path: string; changefreq: string; priority: string }[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/berita', changefreq: 'daily', priority: '0.9' },
  { path: '/proker', changefreq: 'weekly', priority: '0.9' },
  { path: '/pengurus', changefreq: 'monthly', priority: '0.9' },
  { path: '/internal/bank-materi', changefreq: 'monthly', priority: '0.8' },
  { path: '/internal/pengaduan', changefreq: 'monthly', priority: '0.8' },
  { path: '/internal/req-desain', changefreq: 'monthly', priority: '0.7' },
  { path: '/internal/oprec', changefreq: 'weekly', priority: '0.8' },
  { path: '/eksternal/medpart', changefreq: 'monthly', priority: '0.8' },
  { path: '/eksternal/stuban', changefreq: 'monthly', priority: '0.8' },
  { path: '/cek-status', changefreq: 'monthly', priority: '0.7' },
];

function esc(val?: string): string {
  if (!val) return '—';
  return val.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escAttr(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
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
      `🔗 <a href="${SITE_ORIGIN}/admin/oprec">Buka Portal Oprec Admin</a>`,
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

  lines.push(``, `🔗 <a href="${SITE_ORIGIN}/admin/layanan">Kelola di Portal Admin</a>`);
  return lines.join('\n');
}

async function fetchPublishedNews(): Promise<FirestoreNewsDoc[]> {
  try {
    const res = await fetch(FIRESTORE_NEWS_API, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return [];
    const json = (await res.json()) as { documents?: FirestoreNewsDoc[] };
    return (json.documents ?? []).filter(
      (doc) => doc.fields?.status?.stringValue === 'Terbit Publik' && doc.fields?.slug?.stringValue
    );
  } catch {
    return [];
  }
}

async function handleDynamicSitemap(): Promise<Response> {
  const today = new Date().toISOString().slice(0, 10);
  const articles = await fetchPublishedNews();

  const staticEntries = STATIC_SITEMAP_PATHS.map(
    (item) => `  <url>
    <loc>${SITE_ORIGIN}${item.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
  );

  const newsEntries = articles.map((doc) => {
    const slug = encodeURIComponent(doc.fields?.slug?.stringValue ?? '');
    const lastmod = (doc.updateTime ?? today).slice(0, 10);
    return `  <url>
    <loc>${SITE_ORIGIN}/berita/${slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticEntries, ...newsEntries].join('\n')}
</urlset>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=1800',
    },
  });
}

async function handleNewsOgHtml(request: Request, env: Env, slug: string): Promise<Response> {
  if (!env.ASSETS) {
    return new Response('Assets binding not configured', { status: 500 });
  }

  const baseRes = await env.ASSETS.fetch(new Request(new URL('/index.html', request.url)));
  if (!baseRes.ok) return baseRes;

  const articles = await fetchPublishedNews();
  const match = articles.find((doc) => doc.fields?.slug?.stringValue === slug);
  if (!match) return baseRes;

  const title = `${match.fields?.title?.stringValue || 'Berita'} — HIMA K3 UNAIR`;
  const desc =
    match.fields?.excerpt?.stringValue ||
    'Berita dan publikasi resmi HIMA D-IV K3 Universitas Airlangga.';
  const rawCover = match.fields?.coverUrl?.stringValue || '';
  const ogImage = /^https?:\/\//i.test(rawCover)
    ? rawCover
    : `${SITE_ORIGIN}/images/kabinet-hero.jpeg`;
  const canonical = `${SITE_ORIGIN}/berita/${encodeURIComponent(slug)}`;

  let html = await baseRes.text();
  html = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escAttr(title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/i,
      `<meta name="description" content="${escAttr(desc)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
      `<link rel="canonical" href="${escAttr(canonical)}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:type" content="article" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:title" content="${escAttr(title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:description" content="${escAttr(desc)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:url" content="${escAttr(canonical)}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:image" content="${escAttr(ogImage)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:title" content="${escAttr(title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:description" content="${escAttr(desc)}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:image" content="${escAttr(ogImage)}" />`
    );

  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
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

    if (url.pathname === '/sitemap.xml' && request.method === 'GET') {
      return handleDynamicSitemap();
    }

    if (url.pathname.startsWith('/berita/') && request.method === 'GET') {
      const slug = decodeURIComponent(url.pathname.replace('/berita/', '').replace(/\/$/, ''));
      if (slug) {
        return handleNewsOgHtml(request, env, slug);
      }
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  },
};
