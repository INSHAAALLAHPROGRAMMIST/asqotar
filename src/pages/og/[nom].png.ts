import type { APIRoute } from 'astro';
import { ilovalar, type Ilova } from '../../data/ilovalar';
import { ikonka, png } from '../../lib/rasm';

export function getStaticPaths() {
  return [
    { params: { nom: 'asqotar' }, props: {} },
    ...ilovalar.map((ilova) => ({ params: { nom: ilova.slug }, props: { ilova } })),
  ];
}

const xavfsiz = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function qatorlar(matn: string, eni: number) {
  const natija = [''];
  for (const soz of matn.split(' ')) {
    const oxirgi = natija[natija.length - 1]!;
    if (oxirgi && oxirgi.length + soz.length + 1 > eni) natija.push(soz);
    else natija[natija.length - 1] = oxirgi ? `${oxirgi} ${soz}` : soz;
  }
  return natija;
}

const yozuv = (matn: string, x: number, y: number, kegl: number, rang: string, qalin = 400) =>
  `<text x="${x}" y="${y}" font-family="Segoe UI, DejaVu Sans, sans-serif" font-size="${kegl}" font-weight="${qalin}" fill="${rang}">${xavfsiz(matn)}</text>`;

export const GET: APIRoute = async ({ props }) => {
  const { ilova } = props as { ilova?: Ilova };
  // Umumiy suratda hamma ikonka bitta qatorga siğsin
  const qadam = Math.min(132, Math.floor(1040 / ilovalar.length));
  const ich = ilova
    ? ikonka(ilova.slug, 80, 165, 300) +
      yozuv(ilova.nom, 440, 250, 68, '#ffffff', 700) +
      qatorlar(ilova.qisqa, 38)
        .map((q, n) => yozuv(q, 440, 325 + n * 46, 34, '#aab0c6'))
        .join('') +
      yozuv(`asqotar.uz · ${ilova.platforma}`, 440, 520, 30, '#FFD34D')
    : yozuv('Asqotar', 80, 190, 110, '#ffffff', 700) +
      yozuv('beozor ilovalar: reklamasiz, özbekça', 80, 270, 42, '#aab0c6') +
      ilovalar.map((i, n) => ikonka(i.slug, 80 + n * qadam, 360, qadam - 20)).join('') +
      yozuv('asqotar.uz', 80, 570, 32, '#FFD34D');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#101322"/>${ich}</svg>`;
  return new Response(await png(svg), { headers: { 'Content-Type': 'image/png' } });
};
