import Link from 'next/link'
import { sql } from 'drizzle-orm'
import { PageHeader, btnPrimary, btnSecondary, cardClass } from '@/components/admin/ui'
import { countOpenInquiries } from '@/lib/admin/inbox'
import { requireOwnerPage } from '@/lib/auth/require-owner'
import { getDb } from '@/lib/db/client'
import { posts } from '@/lib/db/schema'

export default async function AdminOverviewPage() {
  const owner = await requireOwnerPage()
  const sumWhen = (cond: ReturnType<typeof sql>) =>
    sql<number>`coalesce(sum(case when ${cond} then 1 else 0 end), 0)`
  const [[row], openInquiries] = await Promise.all([
    getDb()
      .select({
        published: sumWhen(sql`${posts.status} = 'published'`),
        draft: sumWhen(sql`${posts.status} = 'draft'`),
        projects: sumWhen(sql`${posts.kind} = 'project'`),
      })
      .from(posts),
    countOpenInquiries(),
  ])

  const stats: [number, string, string][] = [
    [Number(row?.published ?? 0), '件', '公開中の記事・成果物'],
    [Number(row?.draft ?? 0), '件', '下書き'],
    [Number(row?.projects ?? 0), '件', '管理画面で登録した成果物'],
    [openInquiries, '件', '未対応のお問い合わせ'],
  ]

  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title={`おかえりなさい、${owner.name ?? owner.login}`}
        description="記事・成果物と、お問い合わせの状況です。"
        action={
          <div className="flex flex-wrap gap-2.5">
            <Link href="/admin/works/new?kind=project" className={btnPrimary}>
              ＋ 成果物を登録
            </Link>
            <Link href="/admin/works/new?kind=blog" className={btnSecondary}>
              ＋ 記事を書く
            </Link>
          </div>
        }
      />
      <dl className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {stats.map(([value, unit, label]) => (
          <div key={label} className={`${cardClass} px-6 py-[22px]`}>
            <dd className="text-ink-950 text-4xl leading-none font-black">
              {value}
              <span className="text-brand-500 ml-1 text-sm font-bold">{unit}</span>
            </dd>
            <dt className="text-ink-600 mt-2 text-xs font-bold">{label}</dt>
          </div>
        ))}
      </dl>
      {openInquiries > 0 ? (
        <p className="mt-6 text-sm">
          <Link href="/admin/inbox" className="text-brand-500 font-bold">
            未対応のお問い合わせを見る →
          </Link>
        </p>
      ) : null}
    </>
  )
}
