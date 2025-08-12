import { deleteUsers } from "src/lib/db/queries/users"

async function handlerReset(cmdName: string, ...args: string[]) {
  await deleteUsers()
  console.log("Database reset successfully")
}

export { handlerReset }
