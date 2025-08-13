import { XMLParser } from "fast-xml-parser"

type RSSFeed = {
  id: string
  channel: {
    title: string
    link: string
    description: string
    item: RSSItem[]
  }
}

type RSSItem = {
  title: string
  link: string
  description: string
  pubDate: string
}

async function fetchFeed(feedURL: string): Promise<RSSFeed> {
  const res = await fetch(feedURL, {
    method: "GET",
    headers: {
      "Content-Type": "application/rss+xml",
      "User-Agent": "gator",
    },
  })
  const text = await res.text()

  const parser = new XMLParser()
  const parsed = parser.parse(text)
  return validateFeed(parsed.rss)
}

function validateFeed(feed: RSSFeed): RSSFeed {
  if (!feed || !feed.channel) {
    throw new Error("Invalid RSS feed structure")
  }

  if (!feed.channel.title || !feed.channel.link || !feed.channel.description) {
    throw new Error("Missing required channel properties")
  }

  if (!Array.isArray(feed.channel.item)) {
    feed.channel.item = []
  }

  const items = []
  for (const item of feed.channel.item) {
    if (item.title && item.link && item.description && item.pubDate) {
      items.push(item)
    }
  }

  return {
    channel: {
      title: feed.channel.title,
      link: feed.channel.link,
      description: feed.channel.description,
      item: items,
    },
  }
}

export type { RSSFeed, RSSItem }
export { fetchFeed }
