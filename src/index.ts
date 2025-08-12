import { handlerAddFeed } from "./commands/addfeed"
import { handlerAgg } from "./commands/agg"
import { CommandsRegistry, registerCommand, runCommand } from "./commands/commands"
import { handlerFeeds } from "./commands/feeds"
import { handlerFollow } from "./commands/follow"
import { handlerFollowing } from "./commands/following"
import { handlerLogin } from "./commands/login"
import { handlerRegister } from "./commands/register"
import { handlerReset } from "./commands/reset"
import { handlerUsers } from "./commands/users"

async function main() {
  const commandRegistry: CommandsRegistry = {}
  registerCommand(commandRegistry, "login", handlerLogin)
  registerCommand(commandRegistry, "register", handlerRegister)
  registerCommand(commandRegistry, "reset", handlerReset)
  registerCommand(commandRegistry, "users", handlerUsers)
  registerCommand(commandRegistry, "agg", handlerAgg)
  registerCommand(commandRegistry, "addfeed", handlerAddFeed)
  registerCommand(commandRegistry, "feeds", handlerFeeds)
  registerCommand(commandRegistry, "follow", handlerFollow)
  registerCommand(commandRegistry, "following", handlerFollowing)

  const args = process.argv.slice(2)
  if (args.length === 0) {
    console.error("Error: No command provided")
    process.exit(1)
  }

  const command = args[0]
  const commandArgs = args.slice(1)
  try {
    await runCommand(commandRegistry, command, ...commandArgs)
  } catch (error) {
    console.error(`Error: ${(error as Error).message}`)
    process.exit(1)
  }

  process.exit(0)
}

main()
