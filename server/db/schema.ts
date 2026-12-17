import { index, integer, jsonb, pgTable, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core'
import { sql } from 'drizzle-orm'

const timestamps = {
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
}

/** Text columns hold Spanish, the base language; other languages live in article_translations. */
export const articles = pgTable(
  'articles',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    slug: text('slug').notNull().unique(),
    title: text('title').notNull(),
    description: text('description'),
    body: text('body').notNull(),
    author: text('author'),
    image: text('image'),
    category: text('category', { enum: ['geology', 'exploration', 'gis', 'ai', 'news'] }).notNull().default('news'),
    status: text('status', { enum: ['draft', 'published'] }).notNull().default('draft'),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    /** When the title, description or body last changed: translations older than this may be stale. */
    textUpdatedAt: timestamp('text_updated_at', { withTimezone: true }).notNull().defaultNow(),
    ...timestamps,
  },
  (table) => [index('articles_status_published_idx').on(table.status, table.publishedAt)],
)

export const articleTranslations = pgTable(
  'article_translations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    articleId: uuid('article_id').notNull().references(() => articles.id, { onDelete: 'cascade' }),
    locale: text('locale', { enum: ['en', 'pt'] }).notNull(),
    title: text('title').notNull(),
    description: text('description'),
    body: text('body').notNull(),
    status: text('status', { enum: ['draft', 'published'] }).notNull().default('draft'),
    ...timestamps,
  },
  (table) => [uniqueIndex('article_translations_article_locale_idx').on(table.articleId, table.locale)],
)

export const TASK_STATUSES = ['pending', 'running', 'succeeded', 'processed', 'failed'] as const
export type TaskStatus = (typeof TASK_STATUSES)[number]
// Statuses that hold the (type, ref) slot: at most one such task may exist per slot.
export const ACTIVE_TASK_STATUSES = ['pending', 'running', 'succeeded'] as const

export const backgroundTasks = pgTable(
  'background_tasks',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    type: text('type').notNull(),
    status: text('status', { enum: TASK_STATUSES }).notNull().default('pending'),
    payload: jsonb('payload').$type<Record<string, unknown>>().notNull().default({}),
    result: jsonb('result').$type<Record<string, unknown>>(),
    error: text('error'),
    refType: text('ref_type').notNull(),
    refId: text('ref_id').notNull(),
    refKey: text('ref_key').notNull(),
    createdBy: text('created_by').notNull(),
    attempts: integer('attempts').notNull().default(0),
    lockedAt: timestamp('locked_at', { withTimezone: true }),
    startedAt: timestamp('started_at', { withTimezone: true }),
    finishedAt: timestamp('finished_at', { withTimezone: true }),
    ...timestamps,
  },
  (table) => [
    uniqueIndex('background_tasks_active_slot_idx')
      .on(table.type, table.refType, table.refId, table.refKey)
      .where(sql`${table.status} in ('pending', 'running', 'succeeded')`),
    index('background_tasks_status_idx').on(table.status),
    index('background_tasks_ref_idx').on(table.refType, table.refId),
  ],
)
