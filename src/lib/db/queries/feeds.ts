import { eq } from "drizzle-orm"
import { db } from ".."
import { feeds } from "../schema"

async function createFeed(name: string, url: string, userId: string) {
  const [feed] = await db.insert(feeds).values({ name, url, user_id: userId }).returning()
  return feed
}

async function getFeeds() {
  return await db.select().from(feeds)
}

async function getFeedByUrl(url: string) {
  const [feed] = await db.select().from(feeds).where(eq(feeds.url, url))
  return feed
}

export { createFeed, getFeeds, getFeedByUrl }
