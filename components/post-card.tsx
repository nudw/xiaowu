import Link from 'next/link'
import Image from 'next/image'
import { Post } from 'contentlayer/generated'
import { format } from 'date-fns'

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      {post.coverImage && (
        <Link href={post.url}>
          <div className="relative w-full h-48">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </Link>
      )}
      <div className="p-6">
        <div className="flex gap-2 mb-3">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-gray-200 dark:bg-gray-800 rounded text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
        <Link href={post.url}>
          <h2 className="text-2xl font-bold mb-2 hover:text-blue-600 dark:hover:text-blue-400">
            {post.title}
          </h2>
        </Link>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {post.description}
        </p>
        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-500">
          <time dateTime={post.date}>
            {format(new Date(post.date), 'MMM dd, yyyy')}
          </time>
          <span>{post.readingTime} min read</span>
        </div>
      </div>
    </article>
  )
}
