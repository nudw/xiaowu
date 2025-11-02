# Contentlayer + MDX Integration

This repository is configured to use Contentlayer with MDX for managing content like blog posts, tags, and pages.

Highlights
- MDX content stored under `/content`
- GitHub-flavored Markdown (GFM) via `remark-gfm`
- Automatic heading IDs and anchor links via `rehype-slug` and `rehype-autolink-headings`
- Syntax highlighting via `rehype-pretty-code`
- Table of contents generation (TOC) computed from headings
- Typed content collections and helpful query utilities

## Project Structure

- `content/`
  - `posts/` — MDX posts
  - `tags/` — Tag documents used to describe tags
  - `pages/` — Arbitrary MDX pages
- `contentlayer.config.ts` — Contentlayer schema and MDX pipeline
- `lib/content.ts` — Helper utilities to query posts and tags
- `types/contentlayer-generated.d.ts` — Type stubs so TypeScript works before running Contentlayer
- `next.config.js` — Next.js config wrapped with Contentlayer integration

## Schema

Posts frontmatter fields
- `title` (string, required)
- `description` (string)
- `date` (ISO date string, required)
- `updated` (ISO date string)
- `tags` (string[])
- `draft` (boolean, default false)

Computed for posts
- `slug` (derived from file path)
- `readingTime` (from content)
- `toc` (list of headings with depth, text, and id)

Tags frontmatter fields
- `title` (string, required)
- `description` (string)

Pages frontmatter fields
- `title` (string, required)
- `description` (string)

## Authoring Content

1) Create a new post under `content/posts` with the `.mdx` extension. Example:

```
---
title: Understanding MDX
description: A primer on MDX authoring.
date: 2025-01-10
tags:
  - mdx
  - docs
draft: false
---

# Introduction

Write your content here. Use Markdown and embed JSX as needed.
```

2) Tag your post using the `tags` field in the frontmatter. Tags are free-form strings; you can optionally define tag pages under `content/tags/<tag>.md` with `title` and `description` to describe them.

3) Embedding React components

- MDX allows you to embed JSX. For example:

```
<Callout type="info">This is an inline callout component.</Callout>
```

- Ensure that the component is available to the MDX renderer in your Next.js app (e.g., using an `MDXComponents` mapping). The Contentlayer build will compile the MDX; your app is responsible for rendering with the component mapping.

4) Syntax highlighting

- Code blocks are automatically highlighted via `rehype-pretty-code`. Use fenced code blocks with a language identifier, e.g.:

````
```ts
export const hello = 'world';
```
````

5) Table of contents and heading links

- Heading IDs are generated automatically. The table of contents (`toc`) field is computed from headings (levels 2–4) and can be used to render a sidebar TOC in your UI.

## Query Utilities

Use the helpers in `lib/content.ts` to work with content in your Next.js app.

- `getAllPosts()` — all published posts, sorted by date desc
- `getLatestPosts(limit)` — latest N posts
- `getPostsByTag(tag)` — posts with a given tag
- `paginatePosts(page, perPage)` — paginate posts
- `getSearchIndex()` — simplified data for building a client-side search index
- `getTagCounts()` — map of tag => number of posts

Example usage:

```ts
import { getLatestPosts, getPostsByTag } from '@/lib/content';

const posts = getLatestPosts(5);
const mdxPosts = getPostsByTag('mdx');
```

## Build and Development

- Build content only:

```
pnpm content:build
# or
npm run content:build
```

- Next.js development:

```
npm run dev
```

Note: In CI or on first run locally, ensure dependencies are installed and that Contentlayer has generated `contentlayer/generated` by running the `content:build` script or `next build`/`next dev`.
