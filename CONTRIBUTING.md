# Contributing Guide

Thank you for your interest in contributing to this blog project!

## Development Setup

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher

### Getting Started

1. Clone the repository:
```bash
git clone <repository-url>
cd nextjs-blog
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment variables:
```bash
cp .env.example .env
```

4. Start development server:
```bash
npm run dev
```

5. Open http://localhost:3000

## Project Structure

```
├── app/              # Next.js app directory
├── components/       # React components
├── content/          # MDX blog posts
├── lib/             # Utility functions
├── docs/            # Documentation
└── public/          # Static assets
```

## Development Workflow

### Creating Blog Posts

1. Create a new MDX file in `content/posts/`:

```mdx
---
title: Your Post Title
description: A brief description
date: 2024-01-15
tags:
  - tag1
  - tag2
author: Your Name
---

Your content here...
```

2. The post will automatically appear on the homepage

### Making Code Changes

1. Create a new branch:
```bash
git checkout -b feature/your-feature-name
```

2. Make your changes

3. Test your changes:
```bash
npm test
npm run build
```

4. Commit your changes:
```bash
git add .
git commit -m "Description of changes"
```

5. Push and create a pull request

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test reading-time

# Run with coverage
npm test -- --coverage

# Run with UI
npm run test:ui
```

### Writing Tests

- Place tests in `__tests__` directories
- Use descriptive test names
- Follow the Arrange-Act-Assert pattern
- Mock external dependencies
- Test edge cases

Example:
```typescript
import { describe, it, expect } from 'vitest'
import { myFunction } from '../my-module'

describe('myFunction', () => {
  it('should handle normal input', () => {
    const result = myFunction('input')
    expect(result).toBe('expected')
  })
})
```

## Code Style

### TypeScript

- Use TypeScript for all new code
- Define interfaces for component props
- Avoid `any` type
- Use descriptive variable names

### React

- Use functional components
- Use hooks for state management
- Mark client components with 'use client'
- Keep components focused and small

### CSS

- Use Tailwind CSS utilities
- Follow mobile-first approach
- Ensure dark mode compatibility
- Test accessibility

### Naming Conventions

- **Files**: kebab-case (`search-bar.tsx`)
- **Components**: PascalCase (`SearchBar`)
- **Functions**: camelCase (`buildSearchIndex`)
- **Constants**: UPPER_CASE (`API_URL`)

## Commit Messages

Follow conventional commits:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test changes
- `chore:` Build/tool changes

Examples:
```
feat: add search functionality
fix: resolve theme toggle issue
docs: update installation guide
```

## Pull Request Process

1. Update documentation if needed
2. Add tests for new features
3. Ensure all tests pass
4. Update CHANGELOG if applicable
5. Request review from maintainers

### PR Checklist

- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] Code follows style guide
- [ ] All tests passing
- [ ] No console errors
- [ ] Accessible
- [ ] Works in dark mode
- [ ] Responsive design

## Adding Features

### New Component

1. Create component file: `components/my-component.tsx`
2. Add tests: `components/__tests__/my-component.test.tsx`
3. Export from component if needed
4. Document usage

### New Utility

1. Create utility file: `lib/my-utility.ts`
2. Add tests: `lib/__tests__/my-utility.test.ts`
3. Document parameters and return values

### New Route

1. Create in app directory: `app/my-route/page.tsx`
2. Add metadata for SEO
3. Test routing
4. Update sitemap if needed

## Performance

### Guidelines

- Use Next.js Image for all images
- Lazy load heavy components
- Minimize bundle size
- Test Core Web Vitals
- Optimize for mobile

### Checking Performance

```bash
npm run build
npm start
```

Then use:
- Lighthouse
- Chrome DevTools Performance
- WebPageTest

## Accessibility

### Requirements

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Color contrast (WCAG AA)
- Screen reader testing

### Testing

- Use keyboard only
- Test with screen reader
- Check color contrast
- Validate HTML

## Documentation

When adding features, update:

- README.md (if user-facing)
- Relevant docs in `docs/`
- Code comments (if complex)
- JSDoc for public APIs

## Getting Help

- Check existing documentation in `docs/`
- Search existing issues
- Ask in discussions
- Read Next.js documentation

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Provide constructive feedback
- Follow project guidelines

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Feel free to open an issue for:
- Questions about the codebase
- Feature proposals
- Bug reports
- Documentation improvements

Thank you for contributing! 🎉
