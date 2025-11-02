# SEO Implementation

This document explains the SEO features and best practices implemented in the blog.

## Overview

The blog includes comprehensive SEO features:
- Next.js Metadata API
- Open Graph tags
- Twitter Cards
- Sitemap generation
- RSS feed
- Robots.txt
- Canonical URLs
- Structured metadata

## Metadata API

### Site-wide Metadata

In `app/layout.tsx`:

```tsx
export const metadata: Metadata = generateSEOMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  url: siteConfig.url,
  siteName: siteConfig.title,
})
```

### Per-Page Metadata

In `app/posts/[slug]/page.tsx`:

```tsx
export async function generateMetadata({ params }): Promise<Metadata> {
  const post = allPosts.find((post) => post.slug === params.slug)
  
  return generateSEOMetadata({
    title: post.title,
    description: post.description,
    url: `${siteConfig.url}${post.url}`,
    siteName: siteConfig.title,
    type: 'article',
    publishedTime: post.date,
    tags: post.tags,
    image: post.coverImage,
  })
}
```

## SEO Helper (`lib/seo.ts`)

The `generateSEOMetadata` function creates consistent metadata:

```typescript
export function generateSEOMetadata(config: SEOConfig): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}
```

## Open Graph Tags

Automatically generated for all pages:

```html
<meta property="og:title" content="Post Title" />
<meta property="og:description" content="Post description" />
<meta property="og:url" content="https://example.com/posts/slug" />
<meta property="og:site_name" content="My Blog" />
<meta property="og:type" content="article" />
<meta property="og:image" content="https://example.com/image.jpg" />
<meta property="article:published_time" content="2024-01-15" />
<meta property="article:tag" content="tag1" />
```

## Twitter Cards

Twitter cards for rich previews:

```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Post Title" />
<meta name="twitter:description" content="Post description" />
<meta name="twitter:image" content="https://example.com/image.jpg" />
```

## Canonical URLs

Prevents duplicate content issues:

```html
<link rel="canonical" href="https://example.com/posts/slug" />
```

## Sitemap

Auto-generated at `/sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com</loc>
    <lastmod>2024-01-15T00:00:00.000Z</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://example.com/posts/slug</loc>
    <lastmod>2024-01-15T00:00:00.000Z</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

### Features:
- Homepage priority: 1.0
- Post priority: 0.8
- Automatic lastmod dates
- Change frequency hints
- Cached for 1 hour

### Submit to Search Engines:
- Google Search Console
- Bing Webmaster Tools

## Robots.txt

Auto-generated at `/robots.txt`:

```
User-agent: *
Allow: /

Sitemap: https://example.com/sitemap.xml
```

### Features:
- Allows all crawlers
- References sitemap
- Can be customized per environment

## RSS Feed

Available at `/rss.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>My Blog</title>
    <description>Blog description</description>
    <link>https://example.com</link>
    <item>
      <title>Post Title</title>
      <description>Post description</description>
      <link>https://example.com/posts/slug</link>
      <pubDate>Wed, 15 Jan 2024 00:00:00 GMT</pubDate>
      <category>tag1</category>
    </item>
  </channel>
</rss>
```

### Features:
- RSS 2.0 format
- Sorted by date
- Includes categories (tags)
- Author information
- Cached for 1 hour

## Structured Data

### Article Schema (Future Enhancement)

Consider adding JSON-LD for articles:

```typescript
export function generateArticleSchema(post: Post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: post.coverImage,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: post.author,
    },
  }
}
```

## Best Practices

### 1. Title Optimization
- Keep under 60 characters
- Include primary keyword
- Make it compelling
- Unique for each page

### 2. Description Optimization
- Keep under 160 characters
- Include call-to-action
- Summarize content
- Include keywords naturally

### 3. URL Structure
- Use kebab-case
- Keep short and descriptive
- Include keywords
- Avoid dates in URLs

### 4. Images
- Always include alt text
- Use descriptive filenames
- Optimize file size
- Provide Open Graph images

### 5. Internal Linking
- Link related posts
- Use descriptive anchor text
- Create navigation paths
- Build content clusters

## Configuration

Update `lib/site-config.ts`:

```typescript
export const siteConfig = {
  title: 'My Blog',
  description: 'A blog about...',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  author: {
    name: 'Your Name',
    email: 'your@email.com',
    link: 'https://yoursite.com',
  },
}
```

## Environment Variables

Set `NEXT_PUBLIC_SITE_URL` for production:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

**Important**: This affects:
- Canonical URLs
- Sitemap URLs
- RSS feed URLs
- Open Graph URLs

## Testing SEO

### Tools:
1. **Google Search Console**
   - URL inspection
   - Coverage reports
   - Performance data

2. **Bing Webmaster Tools**
   - Similar to GSC
   - Different perspective

3. **Social Media Debuggers**
   - [Facebook Debugger](https://developers.facebook.com/tools/debug/)
   - [Twitter Card Validator](https://cards-dev.twitter.com/validator)
   - [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)

4. **SEO Tools**
   - Lighthouse SEO audit
   - [PageSpeed Insights](https://pagespeed.web.dev/)
   - Ahrefs
   - SEMrush

### Manual Checks:
```bash
# Check sitemap
curl http://localhost:3000/sitemap.xml

# Check robots.txt
curl http://localhost:3000/robots.txt

# Check RSS feed
curl http://localhost:3000/rss.xml

# Validate HTML
# Use W3C Validator
```

## Monitoring

### Track:
- Organic traffic
- Keyword rankings
- Click-through rate (CTR)
- Bounce rate
- Core Web Vitals
- Indexation status

### Google Search Console Setup:
1. Add property
2. Verify ownership
3. Submit sitemap
4. Monitor performance
5. Fix issues

## Common Issues

### 1. Duplicate Content
- **Solution**: Use canonical URLs
- **Prevention**: Consistent URL structure

### 2. Missing Metadata
- **Solution**: Set defaults in layout
- **Prevention**: Validate in CI/CD

### 3. Broken Links
- **Solution**: Regular audits
- **Prevention**: Test builds

### 4. Slow Loading
- **Solution**: Optimize images, code splitting
- **Prevention**: Performance budgets

### 5. Mobile Issues
- **Solution**: Responsive design, testing
- **Prevention**: Mobile-first approach

## Checklist

- [ ] Set NEXT_PUBLIC_SITE_URL
- [ ] Configure site metadata
- [ ] Test Open Graph tags
- [ ] Test Twitter Cards
- [ ] Verify sitemap
- [ ] Verify robots.txt
- [ ] Test RSS feed
- [ ] Submit to search engines
- [ ] Set up GSC
- [ ] Monitor performance
- [ ] Regular content updates
- [ ] Build quality backlinks

## Future Enhancements

- JSON-LD structured data
- Breadcrumbs
- FAQ schema
- Video schema (if applicable)
- Local business schema (if applicable)
- Author profiles
- Social media profiles linking
