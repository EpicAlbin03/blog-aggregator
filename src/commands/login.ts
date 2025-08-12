import { setUser } from "src/config"
import { getUser } from "src/lib/db/queries/users"

async function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error(`Usage: ${cmdName} <username>`)
  }

  const username = args[0]
  const existingUser = await getUser(username)
  if (existingUser?.name !== username) {
    throw new Error(`User with name "${username}" does not exist`)
  }

  setUser(username)
  console.log(`User ${username} logged in successfully`)
}

export { handlerLogin }
