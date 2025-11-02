import { allPosts, allTags } from 'contentlayer/generated';

export type Post = typeof allPosts[number];
export type Tag = typeof allTags[number];

const isPublished = (post: Post) => {
  if (post.draft) return false;
  const now = new Date();
  const date = new Date(post.date);
  return date <= now;
};

export const getAllPosts = (): Post[] => {
  return [...allPosts]
    .filter(isPublished)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getLatestPosts = (limit = 5): Post[] => {
  return getAllPosts().slice(0, limit);
};

export const getAllTags = (): Tag[] => {
  return [...allTags].sort((a, b) => a.title.localeCompare(b.title));
};

export const getPostsByTag = (tagSlugOrName: string): Post[] => {
  const needle = tagSlugOrName.toLowerCase();
  return getAllPosts().filter((p) =>
    (p.tags ?? []).some((t) => t.toLowerCase() === needle)
  );
};

export const paginatePosts = (page: number, perPage = 10) => {
  const posts = getAllPosts();
  const total = posts.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * perPage;
  const end = start + perPage;
  return {
    items: posts.slice(start, end),
    page: currentPage,
    perPage,
    total,
    totalPages,
    hasPrev: currentPage > 1,
    hasNext: currentPage < totalPages
  };
};

export type SearchIndexItem = {
  slug: string;
  title: string;
  description?: string;
  tags: string[];
  date: string;
};

export const getSearchIndex = (): SearchIndexItem[] => {
  return getAllPosts().map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    tags: p.tags ?? [],
    date: p.date
  }));
};

export const getTagCounts = (): Record<string, number> => {
  const counts: Record<string, number> = {};
  for (const post of getAllPosts()) {
    for (const t of post.tags ?? []) {
      const key = t.toLowerCase();
      counts[key] = (counts[key] ?? 0) + 1;
    }
  }
  return counts;
};
