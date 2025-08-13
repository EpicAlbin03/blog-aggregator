import { handlerAddFeed } from "./commands/addfeed"
import { handlerAgg } from "./commands/agg"
import { handlerBrowse } from "./commands/browse"
import { CommandsRegistry, registerCommand, runCommand } from "./commands/commands"
import { handlerFeeds } from "./commands/feeds"
import { handlerFollow } from "./commands/follow"
import { handlerFollowing } from "./commands/following"
import { handlerLogin } from "./commands/login"
import { handlerRegister } from "./commands/register"
import { handlerReset } from "./commands/reset"
import { handlerUnfollow } from "./commands/unfollow"
import { handlerUsers } from "./commands/users"
import { middlewareLoggedIn } from "./middleware"

async function main() {
  const commandRegistry: CommandsRegistry = {}
  registerCommand(commandRegistry, "login", handlerLogin)
  registerCommand(commandRegistry, "register", handlerRegister)
  registerCommand(commandRegistry, "reset", handlerReset)
  registerCommand(commandRegistry, "users", handlerUsers)
  registerCommand(commandRegistry, "agg", handlerAgg)
  registerCommand(commandRegistry, "feeds", handlerFeeds)
  registerCommand(commandRegistry, "addfeed", middlewareLoggedIn(handlerAddFeed))
  registerCommand(commandRegistry, "follow", middlewareLoggedIn(handlerFollow))
  registerCommand(commandRegistry, "unfollow", middlewareLoggedIn(handlerUnfollow))
  registerCommand(commandRegistry, "following", middlewareLoggedIn(handlerFollowing))
  registerCommand(commandRegistry, "browse", middlewareLoggedIn(handlerBrowse))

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
