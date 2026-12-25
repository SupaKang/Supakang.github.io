import type { APIRoute } from 'astro';
import { getPosts } from '../lib/content';

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://supakang.github.io');
  const posts = (await getPosts()).filter(post => !post.data.draft);
  const items = posts
    .map(post => {
      const link = new URL(`/blog/${post.id}/`, base).href;
      return `<item><title>${escape(post.data.title)}</title><link>${link}</link><guid>${link}</guid><pubDate>${post.data.pubDate.toUTCString()}</pubDate><description>${escape(post.data.description)}</description>${post.data.tags.map(tag => `<category>${escape(tag)}</category>`).join('')}</item>`;
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>SupaKang</title><link>${base.href}</link><description>Build logs and notes on AI and automation for engineering work.</description><language>ko</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
