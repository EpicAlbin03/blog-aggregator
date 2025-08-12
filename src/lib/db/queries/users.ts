import { eq } from "drizzle-orm"
import { db } from ".."
import { users } from "../schema"

async function createUser(name: string) {
  const [result] = await db.insert(users).values({ name: name }).returning()
  return result
}

async function getUser(name: string) {
  const [user] = await db.select().from(users).where(eq(users.name, name))
  return user
}

async function getUsers() {
  return await db.select().from(users)
}

async function deleteUsers() {
  await db.delete(users)
}

export { createUser, getUser, deleteUsers, getUsers }
