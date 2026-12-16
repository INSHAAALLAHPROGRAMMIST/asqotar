import type { APIRoute } from 'astro';
import { ilovalar } from '../data/ilovalar';
import { oxirgiVersiya } from '../lib/releaselar';

export const GET: APIRoute = async ({ site }) => {
  // lastmod faqat aniq bilinadigan joyda: ilova sahifasi — oxirgi release sanasi
  const ilovaYollari = await Promise.all(
    ilovalar.map(async (i) => ({ yol: `/ilova/${i.slug}/`, sana: (await oxirgiVersiya(i))?.sana })),
  );
  const yollar: { yol: string; sana?: string }[] = [
    { yol: '/' },
    { yol: '/robototexnika/' },
    { yol: '/haqida/' },
    ...ilovaYollari,
    ...ilovalar.map((i) => ({ yol: `/shartlar/${i.slug}/` })),
    ...ilovalar.filter((i) => i.maxfiylik).map((i) => ({ yol: `/maxfiylik/${i.slug}/` })),
  ];
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    yollar
      .map((y) => `<url><loc>${new URL(y.yol, site).href}</loc>${y.sana ? `<lastmod>${y.sana}</lastmod>` : ''}</url>`)
      .join('\n') +
    '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
