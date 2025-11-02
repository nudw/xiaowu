import Fuse from 'fuse.js'
import { SearchIndexItem } from './search-index'

export interface SearchProvider {
  search(query: string): SearchIndexItem[]
}

export class JSONSearchProvider implements SearchProvider {
  private fuse: Fuse<SearchIndexItem>

  constructor(items: SearchIndexItem[]) {
    this.fuse = new Fuse(items, {
      keys: [
        { name: 'title', weight: 0.5 },
        { name: 'description', weight: 0.3 },
        { name: 'tags', weight: 0.2 },
      ],
      threshold: 0.4,
      includeScore: true,
    })
  }

  search(query: string): SearchIndexItem[] {
    if (!query || query.trim() === '') {
      return []
    }
    return this.fuse.search(query).map((result) => result.item)
  }
}

export class AlgoliaSearchProvider implements SearchProvider {
  constructor(private apiKey: string, private appId: string, private indexName: string) {}

  async search(query: string): Promise<SearchIndexItem[]> {
    throw new Error('Algolia integration not yet implemented')
  }
}

export function createSearchProvider(
  items: SearchIndexItem[],
  type: 'json' | 'algolia' = 'json'
): SearchProvider {
  if (type === 'algolia') {
    throw new Error('Algolia provider requires API credentials')
  }
  return new JSONSearchProvider(items)
}
