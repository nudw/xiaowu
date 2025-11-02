import { NextRequest } from 'next/server'
import { allPosts } from 'contentlayer/generated'
import { buildSearchIndex } from '@/lib/search-index'

export async function GET(request: NextRequest) {
  const searchIndex = buildSearchIndex(allPosts)

  return Response.json(searchIndex, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate',
    },
  })
}
