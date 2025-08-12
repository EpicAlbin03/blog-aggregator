import { fetchFeed } from "src/rss/feed"

async function handlerAgg(cmdName: string, ...args: string[]) {
  const feed = await fetchFeed("https://www.wagslane.dev/index.xml")
  console.dir(feed, { depth: null })
}

export { handlerAgg }
