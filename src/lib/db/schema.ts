import { pgTable, timestamp, uuid, text, unique } from "drizzle-orm/pg-core"

type User = typeof users.$inferSelect
const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom().notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
  name: text("name").notNull().unique(),
})

type Feed = typeof feeds.$inferSelect
const feeds = pgTable("feeds", {
  id: uuid("id").primaryKey().defaultRandom().notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
  lastFetchedAt: timestamp("last_fetched_at"),
  name: text("name").notNull(),
  url: text("url").notNull().unique(),
  user_id: uuid("user_id")
    .notNull()
    .references(() => users.id, {
      onDelete: "cascade",
    }),
})

type FeedFollow = typeof feedFollows.$inferSelect
const feedFollows = pgTable(
  "feed_follows",
  {
    id: uuid("id").primaryKey().defaultRandom().notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at")
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, {
        onDelete: "cascade",
      }),
    feed_id: uuid("feed_id")
      .notNull()
      .references(() => feeds.id, {
        onDelete: "cascade",
      }),
  },
  (table) => ({
    userFeedUnique: unique().on(table.user_id, table.feed_id),
  })
)

type Post = typeof posts.$inferSelect
type NewPost = typeof posts.$inferInsert
const posts = pgTable("posts", {
  id: uuid("id").primaryKey().defaultRandom().notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
  title: text("title").notNull(),
  url: text("url").notNull().unique(),
  description: text("description"),
  publishedAt: timestamp("published_at"),
  feed_id: uuid("feed_id")
    .notNull()
    .references(() => feeds.id, {
      onDelete: "cascade",
    }),
})

export type { User, Feed, FeedFollow, Post, NewPost }
export { users, feeds, feedFollows, posts }
