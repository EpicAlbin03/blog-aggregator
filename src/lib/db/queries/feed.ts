import { db } from ".."
import { feeds } from "../schema"

async function createFeed(name: string, url: string, userId: string) {
  const [feed] = await db.insert(feeds).values({ name, url, user_id: userId }).returning()
  return feed
}

async function getFeeds() {
  return await db.select().from(feeds)
}

export { createFeed, getFeeds }
