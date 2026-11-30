import Image from 'next/image'
import type { ProjectIcon } from '@/lib/project-card-types'

const gridLines =
  'linear-gradient(rgba(17,17,20,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(17,17,20,.06) 1px,transparent 1px)'

/** 成果物カードの色付きの見出し（方眼＋ラベル＋種別） */
export default function ProjectCover({
  label,
  meta,
  bg,
  fg,
  icon,
  size = 'card',
}: {
  label: string
  meta: string
  bg: string
  fg: string
  icon: ProjectIcon
  size?: 'card' | 'hero'
}) {
  const hero = size === 'hero'
  return (
    <div
      className={`relative box-border flex items-end ${hero ? 'h-[180px] p-6 sm:h-[220px] sm:p-8' : 'h-[150px] p-4'}`}
      style={{
        backgroundColor: bg,
        backgroundImage: gridLines,
        backgroundSize: hero ? '32px 32px' : '24px 24px',
      }}
    >
      <span
        className={`flex items-center gap-3 font-extrabold tracking-[-0.03em] ${hero ? 'text-[36px] sm:text-[44px]' : 'text-[26px]'}`}
        style={{ color: fg }}
      >
        {icon && 'image' in icon ? (
          <Image
            src={icon.image}
            alt=""
            width={hero ? 56 : 40}
            height={hero ? 56 : 40}
            className={`${hero ? 'h-14 w-14' : 'h-10 w-10'} object-contain`}
          />
        ) : icon ? (
          <span aria-hidden="true">{icon.text}</span>
        ) : null}
        {label}
      </span>
      {meta ? (
        <span
          className={`absolute rounded-full bg-white/90 px-2.5 py-1 text-[11px] text-[#33334a] ${hero ? 'top-5 right-5' : 'top-3.5 right-3.5'}`}
          style={{ fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }}
        >
          {meta}
        </span>
      ) : null}
    </div>
  )
}
