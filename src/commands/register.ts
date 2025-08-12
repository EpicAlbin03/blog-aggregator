import { setUser } from "src/config"
import { createUser, getUser } from "src/lib/db/queries/users"

async function handlerRegister(cmdName: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error(`Usage: ${cmdName} <name>`)
  }

  const name = args[0]
  const existingUser = await getUser(name)
  if (existingUser?.name === name) {
    throw new Error(`User with name "${name}" already exists`)
  }

  const user = await createUser(name)
  setUser(name)
  console.log(`User "${name}" registered successfully`)
  console.log(user)
}

export { handlerRegister }
