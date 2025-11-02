# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial blog implementation with Next.js 14
- Client-side search with Fuse.js
- Search provider abstraction for future Algolia integration
- RSS feed generation at `/rss.xml`
- Sitemap generation at `/sitemap.xml`
- Robots.txt generation at `/robots.txt`
- SEO metadata using Next.js Metadata API
- Open Graph and Twitter Card support
- Dark/light theme with localStorage persistence
- Image optimization with Next.js Image component
- Dynamic imports for Table of Contents component
- Reading time calculation
- Comprehensive test suite with Vitest
- Accessibility features (WCAG AA compliant)
- Performance optimizations for Core Web Vitals
- MDX support for blog posts with Contentlayer
- Responsive design with Tailwind CSS
- Comprehensive documentation

### Features

#### Search
- Client-side search using JSON index
- Fuzzy search with Fuse.js
- Search by title, description, and tags
- Real-time search results
- Clear search functionality
- Abstracted search provider for easy migration

#### SEO
- Per-page metadata
- Canonical URLs
- Open Graph tags
- Twitter Cards
- RSS feed (RSS 2.0)
- XML sitemap
- Robots.txt
- Image optimization for social sharing

#### Performance
- Next.js Image component
- Dynamic component imports
- Static site generation
- Core Web Vitals optimization
- Optimized image formats (WebP, AVIF)
- Efficient caching strategies

#### Theme
- Dark and light modes
- System preference detection
- localStorage persistence
- No flash of wrong theme
- Accessible color contrast

#### Testing
- Unit tests for utilities
- Component tests
- Search index tests
- RSS generation tests
- Reading time tests
- Theme persistence tests

### Documentation
- README with setup instructions
- CONTRIBUTING guide
- SEARCH implementation docs
- SEO best practices
- PERFORMANCE optimization guide
- THEME persistence explanation
- TESTING guide
- ACCESSIBILITY guidelines

### Sample Content
- Welcome post
- Next.js performance tips
- Search implementation guide
- SEO best practices
- Testing React applications

## [0.1.0] - 2024-01-15

### Added
- Initial project setup
- Basic Next.js configuration
- TypeScript support
- ESLint configuration
- Tailwind CSS setup
- Contentlayer integration
