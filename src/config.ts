import fs from "fs"
import os from "os"
import path from "path"
import { getUser } from "./lib/db/queries/users"

type Config = {
  dbUrl: string
  currentUserName: string
}

function setUser(currentUserName: string): void {
  const config = readConfig()
  config.currentUserName = currentUserName
  writeConfig(config)
}

async function getUserFromConfig() {
  const config = readConfig()
  const username = config.currentUserName
  const user = await getUser(username)
  return user
}

function readConfig(): Config {
  const path = getConfigFilePath()
  const options = { encoding: "utf8" } as const
  const content = fs.readFileSync(path, options)
  const config = JSON.parse(content)
  return validateConfig(config)
}

function getConfigFilePath(): string {
  return path.join(os.homedir(), ".gatorconfig.json")
}

function writeConfig(cfg: Config): void {
  const path = getConfigFilePath()
  const options = { encoding: "utf8" } as const
  const content = JSON.stringify(cfg, null, 2)
  fs.writeFileSync(path, content, options)
}

function validateConfig(rawConfig: any): Config {
  if (typeof rawConfig !== "object" || rawConfig === null) {
    throw new Error("Invalid config format")
  }
  const { dbUrl, currentUserName } = rawConfig
  if (typeof dbUrl !== "string" || typeof currentUserName !== "string") {
    throw new Error("Invalid config properties")
  }
  return rawConfig as Config
}

export { setUser, readConfig, getUserFromConfig }
