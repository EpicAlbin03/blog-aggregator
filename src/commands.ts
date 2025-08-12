import { setUser } from "./config"

type CommandHandler = (cmdName: string, ...args: string[]) => void
type CommandsRegistry = Record<string, CommandHandler>

function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error("Username is required for login")
  }

  const username = args[0]
  setUser(username)
  console.log(`User ${username} logged in successfully`)
}

function registerCommand(registry: CommandsRegistry, cmdName: string, handler: CommandHandler) {
  if (registry[cmdName]) {
    throw new Error(`Command ${cmdName} is already registered`)
  }
  registry[cmdName] = handler
}

function runCommand(registry: CommandsRegistry, cmdName: string, ...args: string[]) {
  const handler = registry[cmdName]
  if (!handler) {
    throw new Error(`Command ${cmdName} is not registered`)
  }
  handler(cmdName, ...args)
}

export type { CommandHandler, CommandsRegistry }
export { handlerLogin, registerCommand, runCommand }
