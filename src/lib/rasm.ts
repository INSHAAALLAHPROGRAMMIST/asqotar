// Ulaşiş suratlari va PNG ikonkalar yiğiş paytida SVG'dan çiziladi.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

export const oqi = (yol: string) => readFileSync(join(process.cwd(), 'public', yol), 'utf-8');

/** Ikonkani berilgan joyga, burçagi yumaloq qilib qöyadi */
export function ikonka(slug: string, x: number, y: number, olcham: number) {
  const id = `q-${slug}`;
  const ich = oqi(`ikonka/${slug}.svg`).replace(
    'width="512" height="512"',
    `x="${x}" y="${y}" width="${olcham}" height="${olcham}"`,
  );
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${olcham}" height="${olcham}" rx="${olcham * 0.236}"/></clipPath><g clip-path="url(#${id})">${ich}</g>`;
}

export const png = async (svg: string, en?: number) => {
  const rasm = sharp(Buffer.from(svg), en ? { density: 300 } : undefined);
  return new Uint8Array(await (en ? rasm.resize(en, en) : rasm).png().toBuffer());
};
