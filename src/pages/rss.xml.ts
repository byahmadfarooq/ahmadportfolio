import type { APIRoute } from 'astro';
import { publishedNotes } from '../data/notes';

export const prerender = true;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
  const items = (await publishedNotes()).map((n) => {
    const link = new URL(`/lab-notes/${n.id}`, site).href;
    return `<item><title>${esc(n.data.title)}</title><link>${link}</link><guid>${link}</guid><pubDate>${n.data.date.toUTCString()}</pubDate><description>${esc(n.data.excerpt)}</description></item>`;
  }).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Lab Notes by Ahmad Farooq</title><link>${new URL('/lab-notes', site).href}</link><description>What Ahmad Farooq is building, learning, and thinking about.</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
