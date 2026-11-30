import { sql } from 'drizzle-orm'
import {
  index,
  integer,
  primaryKey,
  real,
  sqliteTable,
  text,
  uniqueIndex,
} from 'drizzle-orm/sqlite-core'

// D1 は SQLite のため、日付は 'YYYY-MM-DD'、日時は ISO 文字列、配列・オブジェクトは JSON 文字列で保持する

const now = () => new Date().toISOString()
const timestamps = {
  createdAt: text('created_at').notNull().$defaultFn(now),
  updatedAt: text('updated_at').notNull().$defaultFn(now).$onUpdateFn(now),
}

// ============================================
// スキル・取得済み資格（data.ts から移行）
// ============================================

export const SKILL_CATEGORIES = ['core', 'experience', 'learning'] as const
export type SkillCategory = (typeof SKILL_CATEGORIES)[number]

export const skills = sqliteTable('skill', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  // core: コア / experience: 業務経験あり / learning: 学習中
  category: text('category').$type<SkillCategory>().notNull(),
  // 本人のみが知る値。未設定は null
  years: real('years'),
  description: text('description').notNull().default(''),
  sort: integer('sort').notNull().default(0),
  ...timestamps,
})

export const certifications = sqliteTable('certification', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  issuer: text('issuer').notNull().default(''),
  // 'YYYY-MM' または 'YYYY-MM-DD'
  earnedOn: text('earned_on'),
  expiresOn: text('expires_on'),
  badgeUrl: text('badge_url'),
  credentialUrl: text('credential_url'),
  sort: integer('sort').notNull().default(0),
  ...timestamps,
})

// ============================================
// 職務経歴（ホームの Experience）
// ============================================

export const experiences = sqliteTable('experience', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  // 'YYYY-MM'。開始が空なら期間を表示しない。終了が空なら「現在」
  startOn: text('start_on'),
  endOn: text('end_on'),
  titleJa: text('title_ja').notNull(),
  titleEn: text('title_en').notNull().default(''),
  orgJa: text('org_ja').notNull().default(''),
  orgEn: text('org_en').notNull().default(''),
  descJa: text('desc_ja').notNull().default(''),
  descEn: text('desc_en').notNull().default(''),
  tags: text('tags', { mode: 'json' })
    .$type<string[]>()
    .notNull()
    .default(sql`'[]'`),
  // 履歴書（/cv）だけに出す：勤務地と、やったことの箇条書き
  location: text('location').notNull().default(''),
  bullets: text('bullets', { mode: 'json' })
    .$type<string[]>()
    .notNull()
    .default(sql`'[]'`),
  sort: integer('sort').notNull().default(0),
  ...timestamps,
})

// ============================================
// 履歴書（/cv）の見出し・自己紹介・連絡先・学歴。1 行だけ持つ（id = 1）
// ============================================

export type CvLink = { label: string; href: string }
export type CvEducation = { school: string; detail: string; period: string }

export const cvProfile = sqliteTable('cv_profile', {
  id: integer('id').primaryKey(),
  name: text('name').notNull().default(''),
  headline: text('headline').notNull().default(''),
  location: text('location').notNull().default(''),
  summary: text('summary').notNull().default(''),
  links: text('links', { mode: 'json' })
    .$type<CvLink[]>()
    .notNull()
    .default(sql`'[]'`),
  education: text('education', { mode: 'json' })
    .$type<CvEducation[]>()
    .notNull()
    .default(sql`'[]'`),
  updatedAt: text('updated_at').notNull().$defaultFn(now).$onUpdateFn(now),
})

// ============================================
// 管理画面から書く記事（既存 MDX と並べて表示）
// ============================================

export const POST_KINDS = ['blog', 'css-note', 'project'] as const
export type PostKind = (typeof POST_KINDS)[number]

export const posts = sqliteTable(
  'post',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    kind: text('kind').$type<PostKind>().notNull(),
    slug: text('slug').notNull(),
    title: text('title').notNull(),
    category: text('category').notNull().default(''),
    excerpt: text('excerpt').notNull().default(''),
    tags: text('tags', { mode: 'json' })
      .$type<string[]>()
      .notNull()
      .default(sql`'[]'`),
    bodyMd: text('body_md').notNull().default(''),
    // 外部サイトなどへのリンク（MDX の frontmatter の link に相当）。空ならボタンを出さない
    linkLabel: text('link_label').notNull().default(''),
    linkHref: text('link_href').notNull().default(''),
    // 成果物の一覧（Featured project）に出すアイコン。画像の URL か絵文字。空なら既定のアイコン
    icon: text('icon').notNull().default(''),
    status: text('status').$type<'draft' | 'published'>().notNull().default('draft'),
    publishedAt: text('published_at'),
    ...timestamps,
  },
  (t) => [uniqueIndex('post_kind_slug_uq').on(t.kind, t.slug)]
)

// ============================================
// お問い合わせ
// ============================================

export const contactMessages = sqliteTable(
  'contact_message',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    email: text('email').notNull(),
    subject: text('subject').notNull(),
    message: text('message').notNull(),
    status: text('status').$type<'open' | 'done' | 'spam'>().notNull().default('open'),
    mailStatus: text('mail_status')
      .$type<'pending' | 'sent' | 'failed'>()
      .notNull()
      .default('pending'),
    mailError: text('mail_error'),
    ...timestamps,
  },
  (t) => [index('contact_message_status_idx').on(t.status)]
)

// ============================================
// レート制限（お問い合わせ）
// ============================================

export const rateLimits = sqliteTable(
  'rate_limit',
  {
    key: text('key').notNull(),
    windowStart: integer('window_start').notNull(),
    count: integer('count').notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.key, t.windowStart] })]
)
