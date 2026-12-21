// Asqotar Telegram kanaliga post yuboriş.
//
//   node scripts/kanal.mjs tekshir            bot va kanalni tekşiradi, heç narsa yubormaydi
//   node scripts/kanal.mjs yubor fayl.html    fayldagi matnni kanalga yuboradi
//   node scripts/kanal.mjs yubor fayl.html --quruq   yubormaydi, matnni körsatadi
//   node scripts/kanal.mjs yubor fayl.html --rasm rasm.png   rasmli post (matn 1024 belgigaça)
//   node scripts/kanal.mjs boy fayl.html [--quruq]   boy (rich) post: jadval, yoyiladigan bölimlar, rasm, tugma
//       boy'ga lokal rasm: --media id=rasm.png (matnda <img src="tg://photo?id=id"/>)
//   node scripts/kanal.mjs ochir 12              kanaldagi 12-postni öçiradi
//   node scripts/kanal.mjs kanal-rasm rasm.png   kanal rasmini almaştiradi
//   node scripts/kanal.mjs kanal-bio bio.txt     kanal tavsifini almaştiradi (255 belgigaça)
//   node scripts/kanal.mjs guruh-tekshir        muhokama guruhini va botning huquqlarini körsatadi
//   node scripts/kanal.mjs guruh-rasm rasm.png   muhokama guruhi rasmini almaştiradi
//   node scripts/kanal.mjs guruh-bio bio.txt     muhokama guruhi tavsifini almaştiradi (255 belgigaça)
//   node scripts/kanal.mjs bot-rasm rasm.png     botning özining rasmini almaştiradi
//   node scripts/kanal.mjs bot-bio qisqa.txt uzun.txt   botning qisqa (120) va uzun (512) tavsifini almaştiradi
//   Qö'şimça: --korik (rasmsiz postda havola körinişi yoqiq bölsin; odatda öçiq)
//
// Matn Telegram HTML'ida yoziladi (<b>, <i>, <a href="...">). Bot tokeni
// TELEGRAM_BOT_TOKEN muhit özgaruvçisidan yoki ~/.asqotar-bot-token faylidan
// olinadi. Token ekranga, jurnalga va havolaga heç qaçon chiqarilmaydi.

import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const KANAL = '@asqotar';
const [, , amal, fayl, ...bayroqlar] = process.argv;

function tokenOl() {
  let t = process.env.TELEGRAM_BOT_TOKEN;
  if (!t) {
    try {
      t = readFileSync(join(homedir(), '.asqotar-bot-token'), 'utf8');
    } catch {
      // fayl yöq
    }
  }
  t = (t ?? '').replace(/^﻿/, '').trim();
  if (!/^\d+:[\w-]{30,}$/.test(t)) {
    console.error('Bot tokeni topilmadi yoki şakli notöğri (~/.asqotar-bot-token).');
    process.exit(1);
  }
  return t;
}

async function api(token, usul, tana) {
  let javob;
  try {
    const forma = tana instanceof FormData;
    javob = await fetch(`https://api.telegram.org/bot${token}/${usul}`, {
      method: 'POST',
      headers: forma ? {} : { 'content-type': 'application/json' },
      body: forma ? tana : JSON.stringify(tana ?? {}),
    });
  } catch {
    throw new Error('Telegramga ulanib bölmadi');
  }
  const j = await javob.json().catch(() => null);
  if (!j?.ok) throw new Error(j?.description ?? `HTTP ${javob.status}`);
  return j.result;
}

async function tekshir() {
  const token = tokenOl();
  const men = await api(token, 'getMe');
  console.log(`Bot: @${men.username}`);
  const kanal = await api(token, 'getChat', { chat_id: KANAL });
  console.log(`Kanal: ${kanal.title} (${KANAL}, ${kanal.type})`);
  const a = await api(token, 'getChatMember', { chat_id: KANAL, user_id: men.id });
  console.log(`Botning kanaldagi holati: ${a.status}`);
  console.log(`Post yuborişga huquqi: ${a.can_post_messages ? 'bor' : 'YÖQ'}`);
  console.log(`Kanal rasmi va tavsifini özgartiriş huquqi: ${a.can_change_info ? 'bor' : 'YÖQ'}`);
}

function rasmForma(yol) {
  const forma = new FormData();
  forma.set('photo', new Blob([readFileSync(yol)], { type: 'image/png' }), 'rasm.png');
  return forma;
}

// Kanal rasmini almaştiradi (botda «Change channel info» huquqi kerak)
async function kanalRasm() {
  if (!fayl) throw new Error('Rasm faylini ayting: node scripts/kanal.mjs kanal-rasm rasm.png');
  const forma = rasmForma(fayl);
  forma.set('chat_id', KANAL);
  await api(tokenOl(), 'setChatPhoto', forma);
  console.log('Kanal rasmi yangilandi');
}

// Kanal tavsifini (bio) almaştiradi, 255 belgigaça
async function kanalBio() {
  if (!fayl) throw new Error('Tavsif faylini ayting: node scripts/kanal.mjs kanal-bio bio.txt');
  const matn = readFileSync(fayl, 'utf8').replace(/^﻿/, '').trim();
  if (!matn || matn.length > 255) throw new Error(`Tavsif 1–255 belgi bölişi kerak (hozir ${matn.length})`);
  await api(tokenOl(), 'setChatDescription', { chat_id: KANAL, description: matn });
  console.log('Kanal tavsifi yangilandi');
}

// Kanalga ulangan muhokama guruhining raqamini topadi
async function guruhOl(token) {
  const kanal = await api(token, 'getChat', { chat_id: KANAL });
  if (!kanal.linked_chat_id) throw new Error('Kanalga muhokama guruhi ulanmagan');
  return kanal.linked_chat_id;
}

async function guruhTekshir() {
  const token = tokenOl();
  const id = await guruhOl(token);
  const g = await api(token, 'getChat', { chat_id: id });
  console.log(`Guruh: ${g.title} (${g.type}${g.username ? ', @' + g.username : ', yopiq'})`);
  const men = await api(token, 'getMe');
  const a = await api(token, 'getChatMember', { chat_id: id, user_id: men.id });
  console.log(`Botning guruhdagi holati: ${a.status}`);
  console.log(`Guruh rasmi va tavsifini özgartiriş huquqi: ${a.can_change_info ? 'bor' : 'YÖQ'}`);
  console.log(`Tavsif hozir: ${g.description ? g.description : '(böş)'}`);
}

async function guruhRasm() {
  if (!fayl) throw new Error('Rasm faylini ayting: node scripts/kanal.mjs guruh-rasm rasm.png');
  const token = tokenOl();
  const forma = rasmForma(fayl);
  forma.set('chat_id', String(await guruhOl(token)));
  await api(token, 'setChatPhoto', forma);
  console.log('Guruh rasmi yangilandi');
}

async function guruhBio() {
  if (!fayl) throw new Error('Tavsif faylini ayting: node scripts/kanal.mjs guruh-bio bio.txt');
  const matn = readFileSync(fayl, 'utf8').replace(/^﻿/, '').trim();
  if (!matn || matn.length > 255) throw new Error(`Tavsif 1–255 belgi bölişi kerak (hozir ${matn.length})`);
  const token = tokenOl();
  await api(token, 'setChatDescription', { chat_id: await guruhOl(token), description: matn });
  console.log('Guruh tavsifi yangilandi');
}

// Botning özining profil rasmi (Bot API 9.4: setMyProfilePhoto)
async function botRasm() {
  if (!fayl) throw new Error('Rasm faylini ayting: node scripts/kanal.mjs bot-rasm rasm.png');
  const forma = rasmForma(fayl);
  forma.set('photo', JSON.stringify({ type: 'static', photo: 'attach://rasm' }));
  forma.set('rasm', new Blob([readFileSync(fayl)], { type: 'image/png' }), 'rasm.png');
  await api(tokenOl(), 'setMyProfilePhoto', forma);
  console.log('Botning rasmi yangilandi');
}

// Botning qisqa (120) va uzun (512) tavsifi
async function botBio() {
  const uzun = bayroqlar[0];
  if (!fayl || !uzun) throw new Error('Ikki fayl kerak: node scripts/kanal.mjs bot-bio qisqa.txt uzun.txt');
  const o = (y) => readFileSync(y, 'utf8').replace(/^﻿/, '').trim();
  const qisqa = o(fayl);
  const katta = o(uzun);
  if (!qisqa || qisqa.length > 120) throw new Error(`Qisqa tavsif 1–120 belgi (hozir ${qisqa.length})`);
  if (!katta || katta.length > 512) throw new Error(`Uzun tavsif 1–512 belgi (hozir ${katta.length})`);
  const token = tokenOl();
  await api(token, 'setMyShortDescription', { short_description: qisqa });
  await api(token, 'setMyDescription', { description: katta });
  console.log('Botning tavsiflari yangilandi');
}

async function yubor() {
  if (!fayl) {
    console.error('Matn faylini ayting: node scripts/kanal.mjs yubor fayl.html');
    process.exit(1);
  }
  const matn = readFileSync(fayl, 'utf8').replace(/^﻿/, '').trim();
  if (!matn) throw new Error('Fayl böʻş');
  if (matn.length > 4096) throw new Error(`Matn uzun: ${matn.length} belgi (çegara 4096)`);
  if (bayroqlar.includes('--quruq')) {
    console.log(matn);
    console.log(`\n(${matn.length} belgi, yuborilmadi)`);
    return;
  }
  const token = tokenOl();
  const rasmYoli = bayroqlar.includes('--rasm') ? bayroqlar[bayroqlar.indexOf('--rasm') + 1] : null;
  let xabar;
  if (rasmYoli) {
    // Telegram çegarani HTML teglarisiz matn böyiça hisoblaydi
    const uzunlik = matn.replace(/<[^>]+>/g, '').replace(/&(lt|gt|amp|quot);/g, ' ').length;
    if (uzunlik > 1024) throw new Error(`Rasmli postning matni 1024 belgidan oşmasin (hozir ${uzunlik})`);
    const forma = rasmForma(rasmYoli);
    forma.set('chat_id', KANAL);
    forma.set('caption', matn);
    forma.set('parse_mode', 'HTML');
    xabar = await api(token, 'sendPhoto', forma);
  } else {
    xabar = await api(token, 'sendMessage', {
      chat_id: KANAL,
      text: matn,
      parse_mode: 'HTML',
      link_preview_options: { is_disabled: !bayroqlar.includes('--korik') },
    });
  }
  console.log(`Yuborildi: https://t.me/${KANAL.slice(1)}/${xabar.message_id}`);
}

// Boy (rich) post: sarlavha, jadval, yoyiladigan bölimlar, rasmlar va tugmalar bilan.
// Bot API 10.1+, sendRichMessage; çegara: 32768 belgi, 500 blok, 50 media.
async function boy() {
  if (!fayl) throw new Error('Matn faylini ayting: node scripts/kanal.mjs boy fayl.html');
  const matn = readFileSync(fayl, 'utf8').replace(/^﻿/, '').trim();
  const media = (matn.match(/<(img|video|audio|tg-document)\b/g) ?? []).length;
  // --media id=fayl.png: matnda <img src="tg://photo?id=id"/> orqali işlatiladi
  const lokal = bayroqlar.flatMap((b, i) => {
    if (b !== '--media') return [];
    const [id, ...qolgan] = (bayroqlar[i + 1] ?? '').split('=');
    const yol = qolgan.join('=');
    if (!/^[\w-]{1,64}$/.test(id) || !yol) throw new Error('--media id=fayl.png şaklida bölsin');
    if (!matn.includes(`tg://photo?id=${id}`)) throw new Error(`Matnda tg://photo?id=${id} yö'q`);
    return [{ id, baytlar: readFileSync(yol) }];
  });
  for (const [, id] of matn.matchAll(/tg:\/\/photo\?id=([\w-]+)/g)) {
    if (!lokal.some((m) => m.id === id)) throw new Error(`--media ${id}=fayl.png berilmagan`);
  }
  const bloklar = (matn.match(/<(p|h[1-6]|li|tr|details|table|ul|ol|blockquote|figure|hr|footer|img)\b/g) ?? []).length;
  if (matn.length > 32768) throw new Error(`Matn uzun: ${matn.length} belgi (çegara 32768)`);
  if (media > 50) throw new Error(`Media köp: ${media} (çegara 50)`);
  if (bloklar > 500) throw new Error(`Bloklar köp: ${bloklar} (çegara 500)`);
  if (bayroqlar.includes('--quruq')) {
    console.log(`${matn.length} belgi, ${media} media, taxminan ${bloklar} blok; yuborilmadi`);
    return;
  }
  let tana = { chat_id: KANAL, rich_message: { html: matn } };
  if (lokal.length) {
    tana = new FormData();
    tana.set('chat_id', KANAL);
    tana.set('rich_message', JSON.stringify({
      html: matn,
      media: lokal.map((m) => ({ id: m.id, media: { type: 'photo', media: `attach://f_${m.id}` } })),
    }));
    for (const m of lokal) tana.set(`f_${m.id}`, new Blob([m.baytlar], { type: 'image/png' }), `${m.id}.png`);
  }
  const xabar = await api(tokenOl(), 'sendRichMessage', tana);
  console.log(`Yuborildi: https://t.me/${KANAL.slice(1)}/${xabar.message_id}`);
}

// Kanaldagi postni öçiradi: node scripts/kanal.mjs ochir 12
async function ochir() {
  if (!/^\d+$/.test(fayl ?? '')) throw new Error('Post raqamini ayting: node scripts/kanal.mjs ochir 12');
  await api(tokenOl(), 'deleteMessage', { chat_id: KANAL, message_id: Number(fayl) });
  console.log(`Post ${fayl} öçirildi`);
}

try {
  if (amal === 'tekshir') await tekshir();
  else if (amal === 'boy') await boy();
  else if (amal === 'ochir') await ochir();
  else if (amal === 'yubor') await yubor();
  else if (amal === 'kanal-rasm') await kanalRasm();
  else if (amal === 'kanal-bio') await kanalBio();
  else if (amal === 'guruh-tekshir') await guruhTekshir();
  else if (amal === 'guruh-rasm') await guruhRasm();
  else if (amal === 'guruh-bio') await guruhBio();
  else if (amal === 'bot-rasm') await botRasm();
  else if (amal === 'bot-bio') await botBio();
  else {
    console.error('Amal: tekshir, yubor, boy, ochir, kanal-rasm, kanal-bio, guruh-tekshir, guruh-rasm, guruh-bio, bot-rasm yoki bot-bio');
    process.exit(1);
  }
} catch (x) {
  console.error('Xato:', x.message);
  process.exit(1);
}
