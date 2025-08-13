Boot.dev [Build a Blog Aggregator in TypeScript](https://www.boot.dev/courses/build-blog-aggregator-typescript) course

# Gator

A simple RSS feed aggregator built with TypeScript and PostgreSQL.

## Setup Database

```bash
npm run generate
```

```bash
npm run migrate
```

## Run the application

```bash
npm run start <command> [args]
```

## Commands

### User Management

#### Register a new user

Register a new user with the given name

```bash
npm run start register <name>
```

#### Login

Login as an existing user

```bash
npm run start login <username>
```

#### List all users

Display all registered users (current user marked)

```bash
npm run start users
```

#### Reset database

Delete all users and reset the database

```bash
npm run start reset
```

### Feed Management

#### Add a feed

Add a new RSS feed and automatically follow it

```bash
npm run start addfeed <name> <url>
```

#### List all feeds

Display all feeds in the system with their details

```bash
npm run start feeds
```

#### Follow a feed

Follow an existing feed by its URL

```bash
npm run start follow <feed-url>
```

#### Unfollow a feed

Unfollow a feed by its URL

```bash
npm run start unfollow <feed-url>
```

#### List following feeds

Display all feeds that the current user is following

```bash
npm run start following
```

### Content Aggregation

#### Start feed aggregator

Start the RSS feed aggregator to fetch posts at regular intervals

```bash
npm run start agg <time_between_reqs>
```

Time format examples: `500ms`, `1s`, `2m`, `1h`

#### Browse posts

Browse recent posts from feeds you're following

```bash
npm run start browse [limit]
```

Default limit is 2 posts if not specified
