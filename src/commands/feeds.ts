import { getFeeds } from "src/lib/db/queries/feeds"
import { getUserById } from "src/lib/db/queries/users"

async function handlerFeeds(cmdName: string, ...args: string[]) {
  const feeds = await getFeeds()

  if (feeds.length === 0) {
    console.log("No feeds found")
    return
  }

  console.log("Feeds:")
  for (const feed of feeds) {
    const user = await getUserById(feed.user_id)
    console.log(`Name: ${feed.name}`)
    console.log(`URL: ${feed.url}`)
    console.log(`User: ${user.name}`)
    console.log()
  }
}

export { handlerFeeds }
