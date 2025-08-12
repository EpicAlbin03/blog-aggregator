import { deleteFeedFollow } from "src/lib/db/queries/feed-follows"
import { getFeedByUrl } from "src/lib/db/queries/feeds"
import { User } from "src/lib/db/schema"

async function handlerUnfollow(cmdName: string, user: User, ...args: string[]) {
  if (args.length < 1) {
    throw new Error(`Usage: ${cmdName} <feed-url>`)
  }

  const url = args[0]
  const feed = await getFeedByUrl(url)

  await deleteFeedFollow(user.id, feed.id)
  console.log(`Unfollowed feed: ${feed.name} (${feed.url})`)
}

export { handlerUnfollow }
