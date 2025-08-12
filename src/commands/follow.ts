import { getUserFromConfig } from "src/config"
import { createFeedFollow } from "src/lib/db/queries/feed-follows"
import { getFeedByUrl } from "src/lib/db/queries/feeds"

async function handlerFollow(cmdName: string, ...args: string[]) {
  if (args.length < 1) {
    throw new Error(`Usage: ${cmdName} <feed-url>`)
  }

  const url = args[0]
  const feed = await getFeedByUrl(url)
  const user = await getUserFromConfig()

  const feedFollow = await createFeedFollow(user.id, feed.id)
  console.log(`Name: ${feedFollow.feedName}`)
  console.log(`User: ${feedFollow.userName}`)
}

export { handlerFollow }
