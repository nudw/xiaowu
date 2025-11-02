declare module 'contentlayer/generated' {
  // Minimal stubs to make TypeScript happy in environments where Contentlayer hasn't run yet.
  export interface ReadingTime {
    text: string;
    minutes: number;
    time: number;
    words: number;
  }

  export interface TocItem {
    depth: number;
    value: string;
    id: string;
  }

  export interface Post {
    _id: string;
    title: string;
    description?: string;
    date: string;
    updated?: string;
    tags?: string[];
    draft?: boolean;
    slug: string;
    slugAsParams: string;
    url: string;
    readingTime: ReadingTime;
    toc: TocItem[];
    body: { raw: string; code: string };
  }

  export interface Tag {
    _id: string;
    title: string;
    description?: string;
    slug: string;
    body?: { raw: string; code: string };
  }

  export const allPosts: Post[];
  export const allTags: Tag[];
}
