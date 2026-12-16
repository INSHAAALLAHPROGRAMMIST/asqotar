import type { APIRoute } from 'astro';
import { oqi, png } from '../lib/rasm';

export const GET: APIRoute = async () =>
  new Response(await png(oqi('favicon.svg'), 180), { headers: { 'Content-Type': 'image/png' } });
