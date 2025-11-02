import { allPosts } from 'contentlayer/generated'
import { generateRSSFeed } from '@/lib/generate-rss'
import { siteConfig } from '@/lib/site-config'

export async function GET() {
  const rss = generateRSSFeed(allPosts, siteConfig)

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate',
    },
  })
}
