import { describe, it, expect, beforeEach } from 'vitest'
import { buildSearchIndex, searchPosts, SearchIndexItem } from '../search-index'

const mockPosts = [
  {
    slug: 'post-1',
    title: 'Introduction to TypeScript',
    description: 'Learn the basics of TypeScript',
    tags: ['typescript', 'javascript', 'programming'],
    url: '/posts/post-1',
    date: '2024-01-01',
    readingTime: 5,
    body: { raw: '', html: '' },
    _raw: { flattenedPath: 'post-1' },
    _id: 'post-1',
    type: 'Post',
  },
  {
    slug: 'post-2',
    title: 'Advanced React Patterns',
    description: 'Explore advanced patterns in React',
    tags: ['react', 'javascript', 'frontend'],
    url: '/posts/post-2',
    date: '2024-01-02',
    readingTime: 8,
    body: { raw: '', html: '' },
    _raw: { flattenedPath: 'post-2' },
    _id: 'post-2',
    type: 'Post',
  },
  {
    slug: 'post-3',
    title: 'Building APIs with Node.js',
    description: 'Create RESTful APIs using Node.js and Express',
    tags: ['node', 'javascript', 'backend'],
    url: '/posts/post-3',
    date: '2024-01-03',
    readingTime: 10,
    body: { raw: '', html: '' },
    _raw: { flattenedPath: 'post-3' },
    _id: 'post-3',
    type: 'Post',
  },
] as any

describe('buildSearchIndex', () => {
  it('builds search index from posts', () => {
    const index = buildSearchIndex(mockPosts)
    
    expect(index).toHaveLength(3)
    expect(index[0]).toEqual({
      slug: 'post-1',
      title: 'Introduction to TypeScript',
      description: 'Learn the basics of TypeScript',
      tags: ['typescript', 'javascript', 'programming'],
      url: '/posts/post-1',
    })
  })

  it('handles empty posts array', () => {
    const index = buildSearchIndex([])
    expect(index).toEqual([])
  })
})

describe('searchPosts', () => {
  let searchIndex: SearchIndexItem[]

  beforeEach(() => {
    searchIndex = buildSearchIndex(mockPosts)
  })

  it('returns all posts for empty query', () => {
    const results = searchPosts('', searchIndex)
    expect(results).toHaveLength(3)
  })

  it('searches by title', () => {
    const results = searchPosts('TypeScript', searchIndex)
    expect(results).toHaveLength(1)
    expect(results[0].slug).toBe('post-1')
  })

  it('searches by description', () => {
    const results = searchPosts('RESTful', searchIndex)
    expect(results).toHaveLength(1)
    expect(results[0].slug).toBe('post-3')
  })

  it('searches by tags', () => {
    const results = searchPosts('react', searchIndex)
    expect(results).toHaveLength(1)
    expect(results[0].slug).toBe('post-2')
  })

  it('is case insensitive', () => {
    const results = searchPosts('TYPESCRIPT', searchIndex)
    expect(results).toHaveLength(1)
  })

  it('returns multiple matches', () => {
    const results = searchPosts('javascript', searchIndex)
    expect(results).toHaveLength(3)
  })

  it('returns empty array for no matches', () => {
    const results = searchPosts('python', searchIndex)
    expect(results).toEqual([])
  })

  it('handles partial matches', () => {
    const results = searchPosts('Type', searchIndex)
    expect(results).toHaveLength(1)
    expect(results[0].slug).toBe('post-1')
  })
})
