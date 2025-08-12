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

export type { User, Feed, FeedFollow }
export { users, feeds, feedFollows }
