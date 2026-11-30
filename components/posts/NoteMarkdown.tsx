import { proseClassName } from '@/components/ui/prose'
import { renderMarkdown } from '@/lib/markdown/render'

// renderMarkdown はサニタイズ済みの HTML を返す（生の HTML・スクリプト・危険な URL は除去済み）
export default function NoteMarkdown({
  markdown,
  className = '',
  prose = proseClassName,
}: {
  markdown: string
  className?: string
  /** 本文の見た目（既定は従来の記事） */
  prose?: string
}) {
  return (
    <div
      className={`${prose} md-note ${className}`}
      dangerouslySetInnerHTML={{ __html: renderMarkdown(markdown) }}
    />
  )
}
