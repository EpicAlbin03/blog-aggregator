import { getNextFeedToFetch, markFeedFetched } from "src/lib/db/queries/feeds"
import { createPost } from "src/lib/db/queries/posts"
import { NewPost } from "src/lib/db/schema"
import { fetchFeed } from "src/rss/feed"

async function handlerAgg(cmdName: string, ...args: string[]) {
  if (args.length < 1) {
    throw new Error("Usage: agg <time_between_reqs>")
  }

  const timeBetweenReqs = parseDuration(args[0])
  if (!timeBetweenReqs) {
    throw new Error("Invalid time format. Use ms, s, m, or h (e.g., 500ms, 1s, 2m, 1h).")
  }

  scrapeFeeds().catch(handleError)

  const interval = setInterval(() => {
    scrapeFeeds().catch(handleError)
  }, timeBetweenReqs)

  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("Shutting down feed aggregator...")
      clearInterval(interval)
      resolve()
    })
  })
}

async function scrapeFeeds() {
  const nextFeed = await getNextFeedToFetch()
  if (!nextFeed) {
    console.log("No feeds to fetch at the moment.")
    return
  }

  markFeedFetched(nextFeed.id)
  const feed = await fetchFeed(nextFeed.url)

  for (const item of feed.channel.item) {
    const now = new Date()
    try {
      await createPost({
        url: item.link,
        feed_id: nextFeed.id,
        title: item.title,
        createdAt: now,
        updatedAt: now,
        description: item.description,
        publishedAt: new Date(item.pubDate),
      } satisfies NewPost)
      console.log(`Post created: ${item.title}`)
    } catch (error) {
      console.error(
        `Error creating post for feed ${nextFeed.id}: ${
          error instanceof Error ? error.message : error
        }`
      )
    }
  }
}

function parseDuration(durationStr: string) {
  const regex = /^(\d+)(ms|s|m|h)$/
  const match = durationStr.match(regex)
  if (!match) return

  if (match.length !== 3) return

  const value = parseInt(match[1], 10)
  const unit = match[2]
  switch (unit) {
    case "ms":
      return value
    case "s":
      return value * 1000
    case "m":
      return value * 60 * 1000
    case "h":
      return value * 60 * 60 * 1000
    default:
      return
  }
}

function handleError(err: unknown) {
  console.error(`Error scraping feeds: ${err instanceof Error ? err.message : err}`)
}

export { handlerAgg }
