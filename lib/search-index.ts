import { Post } from 'contentlayer/generated'

export interface SearchIndexItem {
  slug: string
  title: string
  description: string
  tags: string[]
  url: string
}

export function buildSearchIndex(posts: Post[]): SearchIndexItem[] {
  return posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    tags: post.tags || [],
    url: post.url,
  }))
}

export function searchPosts(
  query: string,
  posts: SearchIndexItem[]
): SearchIndexItem[] {
  if (!query || query.trim() === '') {
    return posts
  }

  const lowerQuery = query.toLowerCase()
  
  return posts.filter((post) => {
    const titleMatch = post.title.toLowerCase().includes(lowerQuery)
    const descriptionMatch = post.description.toLowerCase().includes(lowerQuery)
    const tagMatch = post.tags.some((tag) =>
      tag.toLowerCase().includes(lowerQuery)
    )
    
    return titleMatch || descriptionMatch || tagMatch
  })
}
