import type { Metadata } from 'next'
import ProjectCard from '@/components/projects/ProjectCard'
import { getMergedProjects } from '@/lib/posts'
import { toProjectCard } from '@/lib/project-cards'

export const metadata: Metadata = { title: 'Projects' }

export default async function ProjectsPage() {
  const projects = (await getMergedProjects()).map(toProjectCard)

  return (
    <main className="mx-auto box-border max-w-[1100px] px-4 pt-12 pb-24 sm:px-8">
      <div className="flex max-w-[640px] flex-col gap-3">
        <span className="text-xs font-bold tracking-[.14em] text-[#6d28d9]">PROJECTS</span>
        <h1 className="text-[36px] leading-[1.15] font-extrabold tracking-[-0.035em] sm:text-[48px]">
          成果物
        </h1>
        <p className="text-[15px] leading-[1.8] text-[#55556a]">
          学習中に制作したプロジェクトや個人開発の成果物です。
        </p>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard
            key={p.slug}
            slug={p.slug}
            title={p.title.ja}
            desc={p.desc.ja}
            label={p.label.ja}
            meta={p.meta}
            bg={p.bg}
            fg={p.fg}
            tags={p.tags}
            icon={p.icon}
          />
        ))}
      </div>
    </main>
  )
}
