import Link from 'next/link'
import ProjectCover from './ProjectCover'
import type { ProjectIcon } from '@/lib/project-card-types'

const mono = { fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }

/** 成果物のカード（ホーム・一覧）。文言は呼び出し側で言語を選んで渡す */
export default function ProjectCard(p: {
  slug: string
  title: string
  desc: string
  label: string
  meta: string
  bg: string
  fg: string
  tags: string[]
  icon: ProjectIcon
}) {
  return (
    <Link
      href={`/projects/${p.slug}`}
      className="hl-card flex flex-col overflow-hidden rounded-[20px] border border-[rgba(17,17,20,.08)] bg-white/85 hover:text-[#111114]"
    >
      <ProjectCover label={p.label} meta={p.meta} bg={p.bg} fg={p.fg} icon={p.icon} />
      <div className="flex flex-1 flex-col gap-2.5 px-5 pt-5 pb-[22px]">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[17px] font-bold">{p.title}</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </div>
        <p className="flex-1 text-[13.5px] leading-[1.75] text-[#55556a]">{p.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {p.tags.map((tg) => (
            <span
              key={tg}
              className="rounded-md bg-[#f3f0fa] px-[9px] py-1 text-[11px] text-[#4c3a8a]"
              style={mono}
            >
              {tg}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
