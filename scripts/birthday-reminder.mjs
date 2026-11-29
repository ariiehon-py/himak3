import fs from 'node:fs';
import path from 'node:path';

const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;
const topicId = process.env.TELEGRAM_TOPIC_MEDINFO;

if (!token || !chatId) {
  console.error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
  process.exit(1);
}

const pengurusPath = path.resolve(process.cwd(), 'src/data/pengurus.json');
const pengurus = JSON.parse(fs.readFileSync(pengurusPath, 'utf-8'));

// Current date in WIB (Asia/Jakarta, UTC+7)
const nowWib = new Date(Date.now() + 7 * 60 * 60 * 1000);
const tomorrowWib = new Date(nowWib.getTime() + 24 * 60 * 60 * 1000);

const fmtDDMM = (d) =>
  `${String(d.getUTCDate()).padStart(2, '0')}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;

const todayKey = fmtDDMM(nowWib);
const tomorrowKey = fmtDDMM(tomorrowWib);

const todayList = pengurus.filter((p) => typeof p.birthday === 'string' && p.birthday.startsWith(todayKey));
const tomorrowList = pengurus.filter((p) => typeof p.birthday === 'string' && p.birthday.startsWith(tomorrowKey));

if (todayList.length === 0 && tomorrowList.length === 0) {
  console.log(`Tidak ada ulang tahun pengurus pada ${todayKey} maupun H-1 (${tomorrowKey}).`);
  process.exit(0);
}

const lines = [`<b>🎂 PENGINGAT ULANG TAHUN PENGURUS HIMA K3</b>`];

if (todayList.length > 0) {
  lines.push(``, `<b>Hari Ini (${todayKey}):</b>`);
  for (const p of todayList) {
    lines.push(`• <b>${p.name}</b> — ${p.role} (${p.dept})`);
  }
}

if (tomorrowList.length > 0) {
  lines.push(``, `<b>Besok / H-1 (${tomorrowKey}) — Siapkan Ucapan:</b>`);
  for (const p of tomorrowList) {
    lines.push(`• <b>${p.name}</b> — ${p.role} (${p.dept})`);
  }
}

const body = {
  chat_id: chatId,
  text: lines.join('\n'),
  parse_mode: 'HTML',
};
if (topicId && Number(topicId) > 0) {
  body.message_thread_id = Number(topicId);
}

const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

const json = await res.json();
if (!res.ok || !json.ok) {
  console.error('Telegram API error:', json);
  process.exit(1);
}
console.log('Birthday reminder sent successfully!');
