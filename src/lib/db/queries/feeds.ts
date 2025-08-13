import { eq, sql } from "drizzle-orm"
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

async function markFeedFetched(feedId: string) {
  const [result] = await db
    .update(feeds)
    .set({
      lastFetchedAt: new Date(),
    })
    .where(eq(feeds.id, feedId))
    .returning()
  return result
}

async function getNextFeedToFetch() {
  const [result] = await db
    .select()
    .from(feeds)
    .orderBy(sql`${feeds.lastFetchedAt} desc nulls first`)
    .limit(1)
  return result
}

export { createFeed, getFeeds, getFeedByUrl, markFeedFetched, getNextFeedToFetch }
