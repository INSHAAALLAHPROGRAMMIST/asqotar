// Yandex va Google qidiruvda körsatadigan 120×120 belgi (ICO içida PNG).
import type { APIRoute } from 'astro';
import { oqi, png } from '../lib/rasm';

export const GET: APIRoute = async () => {
  const rasm = await png(oqi('favicon.svg'), 120);
  const bosh = Buffer.alloc(22);
  bosh.writeUInt16LE(1, 2); // tur: ikonka
  bosh.writeUInt16LE(1, 4); // bitta surat
  bosh.writeUInt8(120, 6);
  bosh.writeUInt8(120, 7);
  bosh.writeUInt16LE(1, 10);
  bosh.writeUInt16LE(32, 12);
  bosh.writeUInt32LE(rasm.length, 14);
  bosh.writeUInt32LE(22, 18);
  return new Response(new Uint8Array(Buffer.concat([bosh, rasm])), { headers: { 'Content-Type': 'image/x-icon' } });
};
