# Search Implementation

This document explains the search functionality and how to migrate to Algolia in the future.

## Architecture

The search system is designed with abstraction in mind, allowing easy migration from client-side JSON search to services like Algolia.

### Components

1. **Search Index Builder** (`lib/search-index.ts`)
   - Builds searchable index from posts
   - Extracts title, description, tags, and metadata
   - Creates lightweight search items

2. **Search Provider Interface** (`lib/search-provider.ts`)
   - Abstract interface for search implementations
   - Currently: JSONSearchProvider (Fuse.js)
   - Future: AlgoliaSearchProvider

3. **Search UI** (`components/search-bar.tsx`)
   - Client-side search component
   - Real-time results
   - Query state management

## Current Implementation (JSON + Fuse.js)

### How It Works

1. **Build Index**:
```typescript
const searchIndex = buildSearchIndex(posts)
```

2. **Create Provider**:
```typescript
const provider = createSearchProvider(searchIndex, 'json')
```

3. **Search**:
```typescript
const results = provider.search('query')
```

### Fuse.js Configuration

```typescript
new Fuse(items, {
  keys: [
    { name: 'title', weight: 0.5 },
    { name: 'description', weight: 0.3 },
    { name: 'tags', weight: 0.2 },
  ],
  threshold: 0.4,
  includeScore: true,
})
```

**Benefits**:
- Fast client-side search
- No server costs
- Works offline
- Privacy-friendly

**Limitations**:
- Limited to ~1000 posts
- Basic fuzzy matching
- No typo tolerance beyond fuzzy
- No analytics

## Future Migration to Algolia

### Why Migrate?

Consider Algolia when:
- You have > 1000 posts
- You need advanced features (synonyms, analytics)
- You want instant typo correction
- You need faceted search

### Migration Steps

1. **Create AlgoliaSearchProvider**:

```typescript
export class AlgoliaSearchProvider implements SearchProvider {
  private client: SearchClient
  private index: SearchIndex

  constructor(apiKey: string, appId: string, indexName: string) {
    this.client = algoliasearch(appId, apiKey)
    this.index = this.client.initIndex(indexName)
  }

  async search(query: string): Promise<SearchIndexItem[]> {
    const { hits } = await this.index.search(query)
    return hits.map(hit => ({
      slug: hit.slug,
      title: hit.title,
      description: hit.description,
      tags: hit.tags,
      url: hit.url,
    }))
  }
}
```

2. **Update Environment Variables**:

```env
NEXT_PUBLIC_ALGOLIA_APP_ID=your_app_id
NEXT_PUBLIC_ALGOLIA_API_KEY=your_search_key
NEXT_PUBLIC_ALGOLIA_INDEX_NAME=blog_posts
```

3. **Index Posts** (build script):

```typescript
import algoliasearch from 'algoliasearch'
import { allPosts } from 'contentlayer/generated'
import { buildSearchIndex } from './lib/search-index'

const client = algoliasearch(
  process.env.ALGOLIA_APP_ID,
  process.env.ALGOLIA_ADMIN_KEY
)
const index = client.initIndex('blog_posts')

const searchIndex = buildSearchIndex(allPosts)
await index.saveObjects(searchIndex, { autoGenerateObjectIDIfNotExist: true })
```

4. **Switch Provider**:

```typescript
const provider = process.env.NEXT_PUBLIC_ALGOLIA_APP_ID
  ? new AlgoliaSearchProvider(
      process.env.NEXT_PUBLIC_ALGOLIA_API_KEY,
      process.env.NEXT_PUBLIC_ALGOLIA_APP_ID,
      process.env.NEXT_PUBLIC_ALGOLIA_INDEX_NAME
    )
  : new JSONSearchProvider(searchIndex)
```

### No UI Changes Required

The abstraction means your UI components don't need to change:

```tsx
// Works with both providers
const results = await searchProvider.search(query)
```

## Search Index Format

```typescript
interface SearchIndexItem {
  slug: string          // Post identifier
  title: string         // Post title
  description: string   // Post description
  tags: string[]        // Post tags
  url: string          // Post URL
}
```

## Performance Considerations

### Client-Side (Current)
- First search: ~50ms (index load)
- Subsequent: ~10ms
- Memory: ~500kb for 100 posts
- Network: 0 (after initial load)

### Algolia (Future)
- Every search: ~100ms (network)
- Memory: Minimal
- Network: ~5kb per search
- Scales infinitely

## Search UI Features

### Current Features
- Real-time search
- Search by title, description, tags
- Clear button
- Result count
- No results message

### Future Enhancements
- Search filters (by tag, date)
- Sort options
- Search analytics
- Search suggestions
- Highlighted results

## Testing

Tests are in `lib/__tests__/search-index.test.ts`:

```bash
npm test search-index
```

Tests cover:
- Index building
- Title search
- Description search
- Tag search
- Case insensitivity
- Partial matching
- Empty results

## API Endpoint

Search index is available at `/api/search`:

```typescript
const response = await fetch('/api/search')
const searchIndex = await response.json()
```

**Use cases**:
- External search clients
- Mobile apps
- Browser extensions
- Analytics

## Accessibility

The search component includes:
- Proper ARIA labels
- Keyboard navigation
- Screen reader support
- Focus management
- Clear visual feedback

## Best Practices

1. **Debounce input**: Prevent excessive searches
2. **Limit results**: Show top 10-20 results
3. **Cache index**: Don't rebuild on every render
4. **Show loading state**: For async searches
5. **Handle errors**: Network failures, etc.

## Migration Checklist

When ready to migrate to Algolia:

- [ ] Sign up for Algolia account
- [ ] Create search index
- [ ] Set up API keys
- [ ] Implement AlgoliaSearchProvider
- [ ] Create index sync script
- [ ] Add to build process
- [ ] Test search functionality
- [ ] Update environment variables
- [ ] Deploy changes
- [ ] Monitor search analytics
