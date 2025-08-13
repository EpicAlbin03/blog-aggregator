import { getPostsForUser } from "src/lib/db/queries/posts"
import { User } from "src/lib/db/schema"

async function handlerBrowse(cmdName: string, user: User, ...args: string[]) {
  let limit = 2
  if (args.length === 1) {
    let specifiedLimit = parseInt(args[0])
    if (specifiedLimit) {
      limit = specifiedLimit
    } else {
      throw new Error(`Usage: ${cmdName} [limit]`)
    }
  }

  const posts = await getPostsForUser(user.id, limit)

  console.log(`Showing ${posts.length} posts for user ${user.name}:`)
  for (const post of posts) {
    console.log(`- ${post.title} (${post.publishedAt?.toISOString()})`)
    console.log(`  URL: ${post.url}`)
    console.log(`  Feed: ${post.feedName} (ID: ${post.feedId})`)
    console.log(`  Created At: ${post.createdAt.toISOString()}`)
    console.log(`  Updated At: ${post.updatedAt.toISOString()}`)
    console.log()
  }
}

export { handlerBrowse }
