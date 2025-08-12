import { readConfig } from "src/config"
import { getUsers } from "src/lib/db/queries/users"

async function handlerUsers(cmdName: string, ...args: string[]) {
  const users = await getUsers()
  const { currentUserName } = readConfig()

  for (const user of users) {
    const isCurrentUser = user.name === currentUserName
    console.log(`* ${user.name}${isCurrentUser ? " (current)" : ""}`)
  }
}

export { handlerUsers }
