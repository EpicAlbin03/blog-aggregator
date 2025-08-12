import { getUserFromConfig } from "src/config"
import { createFeedFollow } from "src/lib/db/queries/feed-follows"
import { createFeed } from "src/lib/db/queries/feeds"
import { Feed, User } from "src/lib/db/schema"

async function handlerAddFeed(cmdName: string, ...args: string[]) {
  if (args.length < 2) {
    throw new Error("Usage: addfeed <name> <url>")
  }

  const name = args[0]
  const url = args[1]
  const user = await getUserFromConfig()

  const feed = await createFeed(name, url, user.id)
  const feedFollow = await createFeedFollow(user.id, feed.id)
  printFeed(feed, user)
  console.log(`Name: ${feedFollow.feedName}`)
  console.log(`User: ${feedFollow.userName}`)
}

function printFeed(feed: Feed, user: User) {
  console.log(`Feed added successfully to ${user.name}:`)
  console.log(feed)
}

export { handlerAddFeed }
