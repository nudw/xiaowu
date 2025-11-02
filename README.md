# Next.js Blog

A modern, performant blog built with Next.js 14, Contentlayer, and TypeScript.

## Features

### Search & Discovery
- **Client-side search**: Fast search using Fuse.js with JSON index
- **RSS feed**: Subscribe at `/rss.xml`
- **Sitemap**: Auto-generated at `/sitemap.xml`
- **robots.txt**: SEO-friendly robots file

### SEO
- Next.js Metadata API for all pages
- Open Graph and Twitter Card support
- Canonical URLs
- Structured metadata per post

### Performance
- Next.js Image component for optimized images
- Dynamic imports for heavy components (Table of Contents)
- Core Web Vitals optimization
- Static generation for optimal performance

### Theme
- Dark/light mode with persistence
- Accessible color contrast
- Smooth theme transitions

### Testing
- Vitest for unit tests
- Tests for reading time calculation
- Tests for search index building
- Tests for RSS feed generation

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── search/        # Search index endpoint
│   ├── posts/             # Blog post pages
│   ├── rss.xml/           # RSS feed route
│   ├── sitemap.xml/       # Sitemap route
│   ├── robots.txt/        # Robots.txt route
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── navigation.tsx     # Navigation bar
│   ├── post-card.tsx      # Post card component
│   ├── search-bar.tsx     # Search component
│   ├── table-of-contents.tsx  # TOC (dynamically imported)
│   ├── theme-provider.tsx # Theme context
│   └── theme-toggle.tsx   # Theme switcher
├── content/               # MDX blog posts
│   └── posts/            # Post files
├── lib/                   # Utilities
│   ├── generate-rss.ts   # RSS feed generation
│   ├── reading-time.ts   # Reading time calculation
│   ├── search-index.ts   # Search index builder
│   ├── search-provider.ts # Search abstraction
│   ├── seo.ts            # SEO metadata helper
│   └── site-config.ts    # Site configuration
└── contentlayer.config.ts # Contentlayer configuration
```

## Creating Blog Posts

Create MDX files in `content/posts/`:

```mdx
---
title: Post Title
description: Post description
date: 2024-01-15
tags:
  - tag1
  - tag2
author: Author Name
coverImage: /images/cover.jpg (optional)
authorImage: /images/author.jpg (optional)
---

Your content here...
```

## Search Abstraction

The search functionality is designed to be provider-agnostic. Currently uses JSON index with Fuse.js, but can easily migrate to Algolia:

```typescript
// Current: JSON search
const provider = createSearchProvider(searchIndex, 'json')

// Future: Algolia
const provider = createSearchProvider(searchIndex, 'algolia')
```

## Testing

Run tests:
```bash
npm test
```

Run tests with UI:
```bash
npm run test:ui
```

## Building for Production

```bash
npm run build
npm start
```

## Performance

This blog is optimized for Core Web Vitals:
- **LCP**: Optimized images with Next/Image
- **FID/INP**: Minimal JavaScript, dynamic imports
- **CLS**: Proper image sizing, no layout shifts
- **TTFB**: Static generation where possible

## License

MIT
