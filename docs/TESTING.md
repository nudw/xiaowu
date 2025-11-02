# Testing Guide

This document explains the testing setup and how to write tests for the blog.

## Testing Stack

- **Test Runner**: Vitest
- **Testing Library**: @testing-library/react
- **DOM Environment**: jsdom

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm test -- --coverage
```

## Test Structure

Tests are located next to the files they test:

```
lib/
  reading-time.ts
  __tests__/
    reading-time.test.ts
components/
  theme-toggle.tsx
  __tests__/
    theme-toggle.test.tsx
```

## Utility Tests

### Reading Time

Tests in `lib/__tests__/reading-time.test.ts`:

```typescript
import { describe, it, expect } from 'vitest'
import { calculateReadingTime } from '../reading-time'

describe('calculateReadingTime', () => {
  it('calculates reading time for short text', () => {
    const text = 'This is a short text with only ten words here.'
    const readingTime = calculateReadingTime(text)
    expect(readingTime).toBe(1)
  })
})
```

**What we test**:
- Short text (< 200 words)
- Medium text (200-500 words)
- Long text (> 500 words)
- Empty text
- Text with extra whitespace
- Rounding behavior

### Search Index

Tests in `lib/__tests__/search-index.test.ts`:

```typescript
import { describe, it, expect, beforeEach } from 'vitest'
import { buildSearchIndex, searchPosts } from '../search-index'

describe('buildSearchIndex', () => {
  it('builds search index from posts', () => {
    const index = buildSearchIndex(mockPosts)
    expect(index).toHaveLength(3)
  })
})
```

**What we test**:
- Index building
- Title search
- Description search
- Tag search
- Case insensitivity
- Partial matching
- Empty results

### RSS Feed Generation

Tests in `lib/__tests__/generate-rss.test.ts`:

```typescript
import { describe, it, expect } from 'vitest'
import { generateRSSFeed } from '../generate-rss'

describe('generateRSSFeed', () => {
  it('generates valid RSS feed', () => {
    const rss = generateRSSFeed(mockPosts, mockConfig)
    expect(rss).toContain('<?xml')
    expect(rss).toContain('<rss')
  })
})
```

**What we test**:
- Valid XML generation
- All posts included
- Correct sorting
- Category inclusion
- Author handling

## Component Tests

### Theme Toggle

Tests in `components/__tests__/theme-toggle.test.tsx`:

```typescript
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeProvider } from '../theme-provider'
import { ThemeToggle } from '../theme-toggle'

describe('Theme Toggle', () => {
  it('renders theme toggle button', () => {
    render(
      <ThemeProvider attribute="class" defaultTheme="system">
        <ThemeToggle />
      </ThemeProvider>
    )
    
    const button = screen.getByRole('button', { name: /toggle theme/i })
    expect(button).toBeDefined()
  })
})
```

**What we test**:
- Button renders
- Theme toggles on click
- localStorage persistence
- Proper ARIA labels

## Writing Tests

### Unit Test Template

```typescript
import { describe, it, expect } from 'vitest'
import { myFunction } from '../my-module'

describe('myFunction', () => {
  it('should do something', () => {
    const result = myFunction(input)
    expect(result).toBe(expected)
  })
  
  it('should handle edge case', () => {
    const result = myFunction(edgeCase)
    expect(result).toBe(expected)
  })
})
```

### Component Test Template

```typescript
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MyComponent } from '../my-component'

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />)
    const element = screen.getByRole('button')
    expect(element).toBeDefined()
  })
})
```

## Mocking

### Mock Data

Create realistic mock data:

```typescript
const mockPosts = [
  {
    slug: 'post-1',
    title: 'Test Post',
    description: 'Test description',
    tags: ['test'],
    url: '/posts/post-1',
    date: '2024-01-01',
    readingTime: 5,
    body: { raw: '', html: '' },
    _raw: { flattenedPath: 'post-1' },
    _id: 'post-1',
    type: 'Post',
  },
] as any
```

### Mock Functions

Use Vitest's mocking:

```typescript
import { vi } from 'vitest'

const mockFn = vi.fn()
mockFn.mockReturnValue('result')
```

### Mock Modules

```typescript
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
}))
```

## Best Practices

### 1. Test Behavior, Not Implementation

❌ Bad:
```typescript
it('calls setState', () => {
  const spy = vi.spyOn(component, 'setState')
  component.doSomething()
  expect(spy).toHaveBeenCalled()
})
```

✅ Good:
```typescript
it('updates the display', () => {
  component.doSomething()
  expect(screen.getByText('Updated')).toBeDefined()
})
```

### 2. Use Descriptive Test Names

❌ Bad:
```typescript
it('works', () => {
  // test
})
```

✅ Good:
```typescript
it('calculates reading time for 200 words as 1 minute', () => {
  // test
})
```

### 3. Arrange-Act-Assert

```typescript
it('filters posts by tag', () => {
  // Arrange
  const posts = createMockPosts()
  
  // Act
  const result = filterByTag(posts, 'javascript')
  
  // Assert
  expect(result).toHaveLength(2)
})
```

### 4. One Assertion Per Test (Ideally)

Focus tests on a single behavior:

```typescript
it('returns empty array for no matches', () => {
  const results = search('nonexistent')
  expect(results).toEqual([])
})

it('is case insensitive', () => {
  const results = search('TYPESCRIPT')
  expect(results.length).toBeGreaterThan(0)
})
```

### 5. Test Edge Cases

```typescript
describe('calculateReadingTime', () => {
  it('handles empty string', () => {
    expect(calculateReadingTime('')).toBe(0)
  })
  
  it('handles null', () => {
    expect(calculateReadingTime(null)).toBe(0)
  })
  
  it('handles very long text', () => {
    const longText = 'word '.repeat(10000)
    expect(calculateReadingTime(longText)).toBeGreaterThan(0)
  })
})
```

## Coverage Goals

Aim for:
- **Utilities**: 90%+ coverage
- **Components**: 70%+ coverage
- **Critical paths**: 100% coverage

Check coverage:
```bash
npm test -- --coverage
```

## CI/CD Integration

Add to your CI pipeline:

```yaml
- name: Run tests
  run: npm test

- name: Check coverage
  run: npm test -- --coverage --reporter=json
```

## Debugging Tests

### Using Vitest UI

```bash
npm run test:ui
```

### Console Logging

```typescript
it('debugs search', () => {
  const results = search('query')
  console.log('Results:', results)
  expect(results).toBeDefined()
})
```

### Screen Debug

```typescript
import { render, screen } from '@testing-library/react'

it('debugs render', () => {
  render(<MyComponent />)
  screen.debug() // Prints DOM
})
```

## Common Issues

### 1. Async Issues

Use async/await:

```typescript
it('fetches data', async () => {
  const data = await fetchData()
  expect(data).toBeDefined()
})
```

### 2. Timer Issues

Mock timers:

```typescript
import { vi } from 'vitest'

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.restoreAllMocks()
})

it('delays execution', () => {
  const callback = vi.fn()
  setTimeout(callback, 1000)
  
  vi.advanceTimersByTime(1000)
  expect(callback).toHaveBeenCalled()
})
```

### 3. Component Not Updating

Use `waitFor`:

```typescript
import { waitFor } from '@testing-library/react'

it('updates eventually', async () => {
  render(<AsyncComponent />)
  
  await waitFor(() => {
    expect(screen.getByText('Loaded')).toBeDefined()
  })
})
```

## Future Testing

Consider adding:

- E2E tests with Playwright
- Visual regression tests
- Accessibility tests
- Performance tests
- Integration tests

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [Kent C. Dodds Testing Blog](https://kentcdodds.com/blog/write-tests)
