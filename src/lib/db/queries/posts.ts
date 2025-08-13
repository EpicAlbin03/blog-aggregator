import { desc, eq } from "drizzle-orm"
import { db } from ".."
import { feedFollows, feeds, NewPost, posts } from "../schema"

async function createPost(post: NewPost) {
  const [newPost] = await db.insert(posts).values(post).returning()
  return newPost
}

async function getPostsForUser(userId: string, limit: number) {
  return await db
    .select({
      id: posts.id,
      createdAt: posts.createdAt,
      updatedAt: posts.updatedAt,
      title: posts.title,
      url: posts.url,
      description: posts.description,
      publishedAt: posts.publishedAt,
      feedId: posts.feed_id,
      feedName: feeds.name,
    })
    .from(posts)
    .innerJoin(feedFollows, eq(posts.feed_id, feedFollows.feed_id))
    .innerJoin(feeds, eq(posts.feed_id, feeds.id))
    .where(eq(feedFollows.user_id, userId))
    .orderBy(desc(posts.publishedAt))
    .limit(limit)
}

export { createPost, getPostsForUser }
