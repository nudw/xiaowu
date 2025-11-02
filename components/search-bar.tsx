'use client'

import { useState, useEffect } from 'react'
import { Post } from 'contentlayer/generated'
import { buildSearchIndex, SearchIndexItem } from '@/lib/search-index'
import { createSearchProvider } from '@/lib/search-provider'
import { PostCard } from './post-card'

interface SearchBarProps {
  posts: Post[]
}

export function SearchBar({ posts }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchIndexItem[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [searchProvider, setSearchProvider] = useState<ReturnType<typeof createSearchProvider> | null>(null)

  useEffect(() => {
    const searchIndex = buildSearchIndex(posts)
    const provider = createSearchProvider(searchIndex)
    setSearchProvider(provider)
  }, [posts])

  useEffect(() => {
    if (!searchProvider || !query.trim()) {
      setResults([])
      setIsSearching(false)
      return
    }

    setIsSearching(true)
    const searchResults = searchProvider.search(query)
    setResults(searchResults)
  }, [query, searchProvider])

  const filteredPosts = isSearching && results.length > 0
    ? posts.filter((post) => results.some((r) => r.slug === post.slug))
    : posts

  return (
    <div>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posts by title, description, or tags..."
          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Search posts"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            aria-label="Clear search"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
      {isSearching && (
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          {results.length === 0 ? 'No results found' : `Found ${results.length} result${results.length === 1 ? '' : 's'}`}
        </p>
      )}
      {!isSearching && query.trim() === '' && (
        <div className="mt-8 space-y-8">
          {filteredPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
      {isSearching && results.length > 0 && (
        <div className="mt-8 space-y-8">
          {filteredPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
