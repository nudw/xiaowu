import { allPosts } from 'contentlayer/generated'
import { PostCard } from '@/components/post-card'
import { SearchBar } from '@/components/search-bar'

export default function Home() {
  const posts = allPosts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Blog Posts</h1>
        <SearchBar posts={posts} />
      </div>
    </div>
  )
}
