# Performance Optimization

This document outlines the performance optimizations implemented in the blog.

## Core Web Vitals

The blog is optimized for all Core Web Vitals metrics:

### 1. Largest Contentful Paint (LCP)

**Target**: < 2.5 seconds

**Optimizations**:
- Next.js Image component with `priority` prop for above-the-fold images
- Static generation for all blog posts
- Optimized image formats (WebP, AVIF)
- Proper image sizing with `sizes` attribute

Example:
```tsx
<Image
  src={post.coverImage}
  alt={post.title}
  fill
  priority
  sizes="(max-width: 768px) 100vw, 896px"
/>
```

### 2. First Input Delay (FID) / Interaction to Next Paint (INP)

**Target**: < 100ms

**Optimizations**:
- Minimal JavaScript bundle
- Dynamic imports for heavy components
- React Server Components by default
- Client components only where needed

Example:
```tsx
const TableOfContents = dynamic(() => import('@/components/table-of-contents'), {
  ssr: false,
})
```

### 3. Cumulative Layout Shift (CLS)

**Target**: < 0.1

**Optimizations**:
- Explicit image dimensions
- `fill` layout with proper aspect ratios
- No theme flash on load
- Consistent component sizing

## Image Optimization

### Next/Image Component

All images use Next.js Image component:

```tsx
import Image from 'next/image'

// Cover images
<Image
  src={post.coverImage}
  alt={post.title}
  fill
  className="object-cover"
  sizes="(max-width: 768px) 100vw, 896px"
/>

// Author avatars
<Image
  src={post.authorImage}
  alt={post.author}
  fill
  className="rounded-full"
  sizes="32px"
/>
```

### Benefits:
- Automatic lazy loading
- Responsive images
- Modern formats (WebP, AVIF)
- Prevents layout shift
- Optimal sizing per device

### Configuration

In `next.config.js`:
```js
images: {
  domains: [],
  formats: ['image/avif', 'image/webp'],
}
```

## Dynamic Imports

Heavy components are loaded dynamically:

### Table of Contents
```tsx
const TableOfContents = dynamic(
  () => import('@/components/table-of-contents'),
  { ssr: false }
)
```

**Benefits**:
- Reduced initial bundle size
- Faster Time to Interactive (TTI)
- Better mobile performance

## Static Generation

All pages are statically generated at build time:

### Blog Posts
```tsx
export async function generateStaticParams() {
  return allPosts.map((post) => ({
    slug: post.slug,
  }))
}
```

**Benefits**:
- Instant page loads
- No server processing
- Optimal TTFB
- Better SEO

## Bundle Optimization

### Code Splitting
- Automatic route-based splitting
- Dynamic imports for large components
- Shared chunks for common dependencies

### Tree Shaking
- ES modules for better tree shaking
- Unused code elimination
- Optimized production builds

## Monitoring

### Next.js Config
```js
experimental: {
  webVitalsAttribution: ['CLS', 'LCP', 'FCP', 'FID', 'TTFB', 'INP']
}
```

### ESLint Rules
The project uses `eslint-config-next` which includes:
- Core Web Vitals rules
- Performance best practices
- Accessibility checks

## Caching Strategy

### RSS Feed & Sitemap
```tsx
return new Response(content, {
  headers: {
    'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate',
  },
})
```

**Benefits**:
- 1 hour cache
- Stale content served while revalidating
- Reduced server load

## Recommendations

1. **Monitor Performance**: Use Lighthouse CI in your deployment pipeline
2. **Image Sizing**: Always provide appropriate `sizes` prop
3. **Priority Loading**: Use `priority` for above-the-fold images
4. **Dynamic Imports**: Consider for components > 50kb
5. **Lazy Loading**: Enabled by default for images
6. **Font Optimization**: Use `next/font` for font loading

## Testing Performance

### Development
```bash
npm run build
npm start
```

Then use:
- Chrome DevTools Lighthouse
- WebPageTest
- Chrome DevTools Performance panel

### Production
- Vercel Analytics (if deployed to Vercel)
- Google Search Console
- Real User Monitoring (RUM) tools

## Performance Budget

| Metric | Budget |
|--------|--------|
| Initial JS | < 200kb |
| Initial CSS | < 50kb |
| LCP | < 2.5s |
| FID/INP | < 100ms |
| CLS | < 0.1 |
| TTFB | < 600ms |

## Future Optimizations

- Consider edge caching for API routes
- Implement service worker for offline support
- Add resource hints (preconnect, prefetch)
- Optimize font loading strategy
- Implement partial hydration
