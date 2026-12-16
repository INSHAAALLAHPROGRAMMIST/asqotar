// Joylaşdan keyin Bing va Yandex'ga sahifalar röyxatini yuboradi (IndexNow).
// Kalit maxfiy emas: u saytda /fb12396dd51b4908fdaf7b631dc49036.txt bölib turişi kerak.
import { readFileSync } from 'node:fs';

const kalit = 'fb12396dd51b4908fdaf7b631dc49036';
const urlList = [...readFileSync('dist/sitemap.xml', 'utf-8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const host = new URL(urlList[0]).host;

const javob = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: kalit, keyLocation: `https://${host}/${kalit}.txt`, urlList }),
});
console.log(`IndexNow: ${urlList.length} ta sahifa, HTTP ${javob.status}`);
if (!javob.ok) process.exit(1);
