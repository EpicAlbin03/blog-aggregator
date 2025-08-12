import { readConfig } from "src/config"
import { createFeed } from "src/lib/db/queries/feed"
import { getUser } from "src/lib/db/queries/users"
import { Feed, User } from "src/lib/db/schema"

async function handlerAddFeed(cmdName: string, ...args: string[]) {
  if (args.length < 2) {
    throw new Error("Usage: addfeed <name> <url>")
  }

  const name = args[0]
  const url = args[1]
  const config = readConfig()
  const username = config.currentUserName
  const user = await getUser(username)

  const feed = await createFeed(name, url, user.id)
  printFeed(feed, user)
}

function printFeed(feed: Feed, user: User) {
  console.log(`Feed added successfully to ${user.name}:`)
  console.log(feed)
}

export { handlerAddFeed }
