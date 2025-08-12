import { getFeedFollowsForUser } from "src/lib/db/queries/feed-follows"
import { User } from "src/lib/db/schema"

async function handlerFollowing(cmdName: string, user: User, ...args: string[]) {
  const feedFollows = await getFeedFollowsForUser(user)
  if (feedFollows.length === 0) {
    console.log("You are not following any feeds.")
    return
  }

  for (const follow of feedFollows) {
    console.log(`Feed: ${follow.feedName} (${follow.feedUrl})`)
    console.log(`Followed by: ${follow.userName}`)
    console.log(`Created at: ${follow.createdAt}`)
    console.log(`Updated at: ${follow.updatedAt}`)
    console.log()
  }
}

export { handlerFollowing }
