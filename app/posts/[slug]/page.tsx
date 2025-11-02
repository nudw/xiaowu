import { notFound } from 'next/navigation'
import { allPosts } from 'contentlayer/generated'
import { format } from 'date-fns'
import { Metadata } from 'next'
import { siteConfig } from '@/lib/site-config'
import { generateSEOMetadata } from '@/lib/seo'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { MDXContent } from '@/components/mdx-content'

const TableOfContents = dynamic(() => import('@/components/table-of-contents'), {
  ssr: false,
})

interface PostPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return allPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const post = allPosts.find((post) => post.slug === params.slug)

  if (!post) {
    return {}
  }

  return generateSEOMetadata({
    title: post.title,
    description: post.description,
    url: `${siteConfig.url}${post.url}`,
    siteName: siteConfig.title,
    type: 'article',
    publishedTime: post.date,
    tags: post.tags,
    image: post.coverImage,
  })
}

export default function PostPage({ params }: PostPageProps) {
  const post = allPosts.find((post) => post.slug === params.slug)

  if (!post) {
    notFound()
  }

  return (
    <article className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {post.coverImage && (
          <div className="relative w-full h-96 mb-8">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover rounded-lg"
              priority
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>
        )}
        
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
            {post.author && post.authorImage && (
              <div className="flex items-center gap-2">
                <div className="relative w-8 h-8">
                  <Image
                    src={post.authorImage}
                    alt={post.author}
                    fill
                    className="rounded-full object-cover"
                    sizes="32px"
                  />
                </div>
                <span>{post.author}</span>
              </div>
            )}
            <time dateTime={post.date}>
              {format(new Date(post.date), 'MMMM dd, yyyy')}
            </time>
            <span>{post.readingTime} min read</span>
          </div>
          {post.tags.length > 0 && (
            <div className="flex gap-2 mt-4">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gray-200 dark:bg-gray-800 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <div className="flex gap-8">
          <div className="flex-1">
            <MDXContent code={post.body.html} />
          </div>
          <aside className="hidden lg:block w-64">
            <TableOfContents />
          </aside>
        </div>
      </div>
    </article>
  )
}
