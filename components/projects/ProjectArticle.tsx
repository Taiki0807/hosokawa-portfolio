import Link from 'next/link'
import ProjectCover from './ProjectCover'
import type { ProjectCardData } from '@/lib/project-card-types'

const mono = { fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }

type Props = {
  card: ProjectCardData
  date: string
  readingTime: number
  link: { label: string; href: string } | null
  children: React.ReactNode
}

/** 成果物の記事（MDX・管理画面の記事のどちらも）。デザイン「Grid & Glow」に合わせる */
export default function ProjectArticle({ card, date, readingTime, link, children }: Props) {
  const external = link ? !link.href.startsWith('/') : false
  return (
    <main className="mx-auto box-border max-w-[880px] px-4 pt-10 pb-24 sm:px-8">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-xs font-bold tracking-[.12em] text-[#55556a] hover:text-[#111114]"
      >
        <span aria-hidden="true">←</span> PROJECTS
      </Link>

      <article className="mt-6 overflow-hidden rounded-[24px] border border-[rgba(17,17,20,.08)] bg-white/85 shadow-[0_30px_60px_-36px_rgba(40,20,80,.25)]">
        <ProjectCover
          label={card.label.ja}
          meta={card.meta}
          bg={card.bg}
          fg={card.fg}
          icon={card.icon}
          size="hero"
        />
        <div className="flex flex-col gap-5 px-6 pt-8 pb-8 sm:px-10 sm:pt-10">
          <span className="text-xs font-bold tracking-[.14em] text-[#6d28d9]">PROJECT</span>
          <h1 className="text-[34px] leading-[1.15] font-extrabold tracking-[-0.035em] sm:text-[44px]">
            {card.title.ja}
          </h1>
          {card.desc.ja ? (
            <p className="text-base leading-[1.85] text-[#55556a]">{card.desc.ja}</p>
          ) : null}
          <div
            className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#6b6b80]"
            style={mono}
          >
            <span>{date.replaceAll('-', '.')}</span>
            <span aria-hidden="true">·</span>
            <span>{readingTime} min read</span>
          </div>
          {card.tags.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5" aria-label="使った技術">
              {card.tags.map((tg) => (
                <li
                  key={tg}
                  className="rounded-md bg-[#f3f0fa] px-[9px] py-1 text-[11px] text-[#4c3a8a]"
                  style={mono}
                >
                  {tg}
                </li>
              ))}
            </ul>
          ) : null}
          {link ? (
            <a
              href={link.href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex h-11 w-fit items-center gap-2 rounded-xl border border-[#111114] bg-[#111114] px-5 text-sm font-semibold text-white hover:text-white"
            >
              {link.label}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
          ) : null}
        </div>
        <div className="border-t border-[rgba(17,17,20,.08)] px-6 py-8 sm:px-10 sm:py-10">
          {children}
        </div>
      </article>

      <Link
        href="/projects"
        className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-[#6d28d9] hover:text-[#111114]"
      >
        <span aria-hidden="true">←</span> 成果物の一覧へ
      </Link>
    </main>
  )
}
