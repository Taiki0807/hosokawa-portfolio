import type { Lang } from '@/config/home'

export type ProjectIcon = { image: string } | { text: string } | null

/** 成果物カード（ホーム・一覧・記事の見出し）に使う値。日本語と英語の両方を持つ */
export type ProjectCardData = {
  slug: string
  title: Record<Lang, string>
  desc: Record<Lang, string>
  label: Record<Lang, string>
  meta: string
  bg: string
  fg: string
  tags: string[]
  icon: ProjectIcon
}
