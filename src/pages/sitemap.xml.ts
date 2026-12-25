import type { APIRoute } from 'astro';
import { getPosts, getProjects, tagSlug } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://supakang.github.io');
  const posts = (await getPosts()).filter(post => !post.data.draft);
  const projects = (await getProjects()).filter(project => !project.data.draft);
  const tags = new Set(posts.flatMap(post => post.data.tags.map(tagSlug)));

  const entries: { path: string; lastmod?: Date }[] = [
    { path: '/' },
    { path: '/blog/' },
    { path: '/projects/' },
    { path: '/about/' },
    ...posts.map(post => ({ path: `/blog/${post.id}/`, lastmod: post.data.updatedDate ?? post.data.pubDate })),
    ...projects.map(project => ({ path: `/projects/${project.id}/` })),
    ...[...tags].map(tag => ({ path: `/tags/${tag}/` })),
  ];

  const urls = entries
    .map(({ path, lastmod }) => {
      const loc = new URL(path, base).href;
      return `<url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>` : ''}</url>`;
    })
    .join('');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
