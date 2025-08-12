import { CommandsRegistry, handlerLogin, registerCommand, runCommand } from "./commands"

function main() {
  const commandRegistry: CommandsRegistry = {}
  registerCommand(commandRegistry, "login", handlerLogin)

  const args = process.argv.slice(2)
  if (args.length === 0) {
    console.error("Error: No command provided")
    process.exit(1)
  }

  const command = args[0]
  const commandArgs = args.slice(1)
  try {
    runCommand(commandRegistry, command, ...commandArgs)
  } catch (error) {
    console.error(`Error: ${(error as Error).message}`)
    process.exit(1)
  }
}

main()
