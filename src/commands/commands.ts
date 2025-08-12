import { User } from "src/lib/db/schema"

type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>
type CommandsRegistry = Record<string, CommandHandler>

type UserCommandHandler = (cmdName: string, user: User, ...args: string[]) => Promise<void>

function registerCommand(registry: CommandsRegistry, cmdName: string, handler: CommandHandler) {
  if (registry[cmdName]) {
    throw new Error(`Command ${cmdName} is already registered`)
  }
  registry[cmdName] = handler
}

async function runCommand(registry: CommandsRegistry, cmdName: string, ...args: string[]) {
  const handler = registry[cmdName]
  if (!handler) {
    throw new Error(`Command ${cmdName} is not registered`)
  }
  await handler(cmdName, ...args)
}

export type { CommandHandler, CommandsRegistry, UserCommandHandler }
export { registerCommand, runCommand }
