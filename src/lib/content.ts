import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;
export type ProjectEntry = CollectionEntry<'projects'>;

const showDrafts = import.meta.env.DEV;

export async function getPosts(): Promise<Post[]> {
  return (await getCollection('blog', ({ data }) => showDrafts || !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getProjects(): Promise<ProjectEntry[]> {
  return (await getCollection('projects', ({ data }) => showDrafts || !data.draft))
    .sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}

export function readMinutes(post: Post): number {
  if (post.data.readMin) return post.data.readMin;
  const chars = (post.body ?? '').replace(/```[\s\S]*?```/g, '').replace(/\s+/g, '').length;
  return Math.max(1, Math.ceil(chars / 500));
}

export function tagSlug(tag: string): string {
  return tag.trim().toLowerCase().replace(/\s+/g, '-');
}

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
