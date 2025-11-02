import { describe, it, expect } from 'vitest'
import { generateRSSFeed } from '../generate-rss'

const mockPosts = [
  {
    slug: 'post-1',
    title: 'First Post',
    description: 'This is the first post',
    tags: ['test'],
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
    title: 'Second Post',
    description: 'This is the second post',
    tags: ['test', 'blog'],
    url: '/posts/post-2',
    date: '2024-01-02',
    author: 'John Doe',
    readingTime: 3,
    body: { raw: '', html: '' },
    _raw: { flattenedPath: 'post-2' },
    _id: 'post-2',
    type: 'Post',
  },
] as any

const mockConfig = {
  title: 'Test Blog',
  description: 'A test blog',
  url: 'https://example.com',
  author: {
    name: 'Test Author',
    email: 'test@example.com',
    link: 'https://example.com',
  },
}

describe('generateRSSFeed', () => {
  it('generates valid RSS feed', () => {
    const rss = generateRSSFeed(mockPosts, mockConfig)
    
    expect(rss).toContain('<?xml')
    expect(rss).toContain('<rss')
    expect(rss).toContain('<channel>')
    expect(rss).toContain('<title>Test Blog</title>')
    expect(rss).toContain('<description>A test blog</description>')
  })

  it('includes all posts in feed', () => {
    const rss = generateRSSFeed(mockPosts, mockConfig)
    
    expect(rss).toContain('First Post')
    expect(rss).toContain('Second Post')
    expect(rss).toContain('This is the first post')
    expect(rss).toContain('This is the second post')
  })

  it('sorts posts by date in descending order', () => {
    const rss = generateRSSFeed(mockPosts, mockConfig)
    
    const firstPostIndex = rss.indexOf('Second Post')
    const secondPostIndex = rss.indexOf('First Post')
    
    expect(firstPostIndex).toBeLessThan(secondPostIndex)
  })

  it('includes categories for tags', () => {
    const rss = generateRSSFeed(mockPosts, mockConfig)
    
    expect(rss).toContain('test')
    expect(rss).toContain('blog')
  })

  it('handles posts with custom author', () => {
    const rss = generateRSSFeed(mockPosts, mockConfig)
    
    expect(rss).toContain('John Doe')
  })
})
