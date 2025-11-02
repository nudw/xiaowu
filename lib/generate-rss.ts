import { Feed } from 'feed'
import { Post } from 'contentlayer/generated'

export interface SiteConfig {
  title: string
  description: string
  url: string
  author: {
    name: string
    email?: string
    link?: string
  }
}

export function generateRSSFeed(posts: Post[], config: SiteConfig): string {
  const feed = new Feed({
    title: config.title,
    description: config.description,
    id: config.url,
    link: config.url,
    language: 'en',
    favicon: `${config.url}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}, ${config.author.name}`,
    author: {
      name: config.author.name,
      email: config.author.email,
      link: config.author.link,
    },
  })

  posts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .forEach((post) => {
      const url = `${config.url}${post.url}`
      feed.addItem({
        title: post.title,
        id: url,
        link: url,
        description: post.description,
        content: post.description,
        author: [
          {
            name: post.author || config.author.name,
            email: config.author.email,
            link: config.author.link,
          },
        ],
        date: new Date(post.date),
        category: post.tags.map((tag) => ({ name: tag })),
      })
    })

  return feed.rss2()
}
