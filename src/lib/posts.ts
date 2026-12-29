import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export function readingTime(body: string | undefined): number {
  const words = (body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`[\]()!-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function tagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function adjacentPosts(posts: Post[], id: string): { previous?: Post; next?: Post } {
  const index = posts.findIndex((post) => post.id === id);
  return {
    next: index > 0 ? posts[index - 1] : undefined,
    previous: index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined,
  };
}

export function relatedPosts(posts: Post[], post: Post, limit = 2): Post[] {
  const tags = new Set(post.data.tags.map(tagSlug));
  const scored = posts
    .filter((item) => item.id !== post.id)
    .map((item) => ({
      item,
      score:
        item.data.tags.filter((tag) => tags.has(tagSlug(tag))).length +
        (item.data.category === post.data.category ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score || b.item.data.pubDate.valueOf() - a.item.data.pubDate.valueOf());
  return scored.slice(0, limit).map((entry) => entry.item);
}

export function collectTags(posts: Post[]): { tag: string; slug: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, slug: tagSlug(tag), count }))
    .sort((a, b) => a.tag.localeCompare(b.tag));
}

export function collectCategories(posts: Post[]): { category: string; slug: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    counts.set(post.data.category, (counts.get(post.data.category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([category, count]) => ({ category, slug: tagSlug(category), count }))
    .sort((a, b) => a.category.localeCompare(b.category));
}
