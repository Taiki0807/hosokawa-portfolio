import 'server-only'
import { PROJECT_FALLBACK_COLORS, PROJECT_STYLES } from '@/config/home'
import type { ProjectCardData } from '@/lib/project-card-types'
import type { ProjectMeta } from '@/lib/content'
import { isAllowedImageUrl } from '@/lib/r2'

// 見た目が決まっていない成果物の色は、slug から決める（どのページでも同じ色にする）
function fallbackColors(slug: string) {
  const sum = [...slug].reduce((n, c) => n + c.charCodeAt(0), 0)
  return PROJECT_FALLBACK_COLORS[sum % PROJECT_FALLBACK_COLORS.length]
}

export function toProjectCard(
  p: Pick<ProjectMeta, 'slug' | 'title' | 'description' | 'tags' | 'icon'>
): ProjectCardData {
  const style = PROJECT_STYLES[p.slug]
  const colors = style ?? fallbackColors(p.slug)
  return {
    slug: p.slug,
    title: { ja: p.title, en: style?.title?.en ?? p.title },
    desc: { ja: p.description, en: style?.desc?.en ?? p.description },
    label: style?.label ?? { ja: p.tags[0] ?? p.title, en: p.tags[0] ?? p.title },
    meta: style?.meta ?? '',
    bg: colors.bg,
    fg: colors.fg,
    tags: p.tags,
    // 見た目が決まっていない成果物は、管理画面で入れたアイコンを見出しに添える
    icon:
      style || !p.icon
        ? null
        : p.icon.startsWith('/') || isAllowedImageUrl(p.icon)
          ? { image: p.icon }
          : { text: p.icon },
  }
}
