import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PrintButton from '@/components/cv/PrintButton'
import { getCvProfile } from '@/lib/cv/queries'
import { isAllowedCvHref } from '@/lib/cv/schema'
import { getExperiences } from '@/lib/experience/queries'
import { formatPeriod } from '@/lib/experience/format'
import { getMergedProjects } from '@/lib/posts'
import { getSkillsAndCertifications } from '@/lib/skills/queries'

export const metadata: Metadata = { title: '履歴書' }

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-7 break-inside-avoid-page">
      <h2 className="border-b border-[#e5e5e5] pb-1.5 text-[11px] font-semibold tracking-[.08em] text-[#737373] uppercase">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  )
}

const dot = <span className="px-1.5 text-[#a3a3a3]">·</span>

function joinWithDots(items: string[]) {
  return items.map((x, i) => (
    <span key={x}>
      {i > 0 ? dot : null}
      {x}
    </span>
  ))
}

/** 'YYYY-MM' → 'YYYY.MM' */
const ym = (d: string | null) => (d ? d.slice(0, 7).replace('-', '.') : '')

export default async function CvPage() {
  const [profile, experience, { skills, certifications }, projects] = await Promise.all([
    getCvProfile(),
    getExperiences(),
    getSkillsAndCertifications(),
    getMergedProjects(),
  ])
  const links = (profile?.links ?? []).filter((l) => isAllowedCvHref(l.href))
  const practical = skills.filter((s) => s.category !== 'learning').map((s) => s.name)
  const learning = skills.filter((s) => s.category === 'learning').map((s) => s.name)

  return (
    <main className="mx-auto box-border max-w-[880px] px-4 pt-8 pb-24 sm:px-8 print:max-w-none print:p-0">
      <div className="mb-5 flex justify-end print:hidden">
        <PrintButton />
      </div>

      <article className="bg-white px-6 py-10 text-[14px] leading-[1.45] text-[#404040] shadow-[0_24px_60px_-20px_rgba(17,17,20,.25)] sm:px-12 sm:py-12 print:p-0 print:shadow-none">
        <header className="flex items-start gap-5 sm:gap-6">
          <Image
            src="/avatar.jpg"
            alt=""
            width={72}
            height={72}
            priority
            className="h-[72px] w-[72px] flex-none rounded-full object-cover"
          />
          <div className="min-w-0">
            <h1 className="text-[30px] leading-[1.2] font-bold tracking-[-0.02em] text-[#171717]">
              {profile?.name || 'Hosokawa'}
            </h1>
            {profile?.headline ? (
              <p className="mt-1 text-[15px] text-[#525252]">{profile.headline}</p>
            ) : null}
            {profile?.location ? (
              <p className="text-[12px] text-[#737373]">{profile.location}</p>
            ) : null}
            {links.length > 0 ? (
              <ul className="mt-2.5 flex flex-wrap text-[12px] text-[#525252]">
                {links.map((l, i) => (
                  <li key={l.href}>
                    {i > 0 ? dot : null}
                    <a href={l.href} className="hover:text-[#6d28d9]">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </header>

        {profile?.summary ? (
          <p className="mt-6 border-t border-[#e5e5e5] pt-5 whitespace-pre-line text-[#525252]">
            {profile.summary}
          </p>
        ) : null}

        {experience.length > 0 ? (
          <Section title="Work Experience">
            <div className="flex flex-col gap-5">
              {experience.map((e) => {
                const period = formatPeriod(e.startOn, e.endOn, '現在')
                return (
                  <div key={e.id} className="break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="text-[14px]">
                        {e.orgJa ? (
                          <>
                            <span className="font-semibold text-[#171717]">{e.orgJa}</span>
                            <span className="text-[#737373]"> — {e.titleJa}</span>
                          </>
                        ) : (
                          <span className="font-semibold text-[#171717]">{e.titleJa}</span>
                        )}
                      </h3>
                      {period ? (
                        <span className="text-[12px] whitespace-nowrap text-[#737373]">
                          {period}
                        </span>
                      ) : null}
                    </div>
                    {e.location ? (
                      <p className="text-[12px] text-[#737373] italic">{e.location}</p>
                    ) : null}
                    {e.descJa ? <p className="mt-1.5">{e.descJa}</p> : null}
                    {e.bullets.length > 0 ? (
                      <ul className="mt-1.5 list-disc pl-5 text-[13px] marker:text-[#a3a3a3]">
                        {e.bullets.map((b) => (
                          <li key={b} className="mt-0.5">
                            {b}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {e.tags.length > 0 ? (
                      <p className="mt-1.5 text-[12px] text-[#737373]">{joinWithDots(e.tags)}</p>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </Section>
        ) : null}

        {projects.length > 0 ? (
          <Section title="Projects">
            <ul className="flex flex-col gap-1.5">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="font-semibold text-[#171717] hover:text-[#6d28d9]"
                  >
                    {p.title}
                  </Link>
                  {p.description ? (
                    <span className="text-[#737373]"> — {p.description}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        {skills.length > 0 ? (
          <Section title="Skills">
            <dl className="flex flex-col gap-1">
              {practical.length > 0 ? (
                <div className="flex flex-wrap gap-x-2">
                  <dt className="text-[#737373]">実務経験あり：</dt>
                  <dd>{joinWithDots(practical)}</dd>
                </div>
              ) : null}
              {learning.length > 0 ? (
                <div className="flex flex-wrap gap-x-2">
                  <dt className="text-[#737373]">学習中：</dt>
                  <dd>{joinWithDots(learning)}</dd>
                </div>
              ) : null}
            </dl>
          </Section>
        ) : null}

        {certifications.length > 0 ? (
          <Section title="Certifications">
            <ul className="flex flex-col gap-1">
              {certifications.map((c) => (
                <li key={c.id} className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span>
                    {c.credentialUrl ? (
                      <a
                        href={c.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#171717] hover:text-[#6d28d9]"
                      >
                        {c.name}
                      </a>
                    ) : (
                      <span className="font-semibold text-[#171717]">{c.name}</span>
                    )}
                    {c.issuer ? <span className="text-[#737373]"> — {c.issuer}</span> : null}
                  </span>
                  {c.earnedOn ? (
                    <span className="text-[12px] text-[#737373]">{ym(c.earnedOn)}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        {(profile?.education ?? []).length > 0 ? (
          <Section title="Education">
            <ul className="flex flex-col gap-1">
              {profile!.education.map((e, i) => (
                <li key={i} className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span>
                    <span className="font-semibold text-[#171717]">{e.school}</span>
                    {e.detail ? <span className="text-[#737373]"> — {e.detail}</span> : null}
                  </span>
                  {e.period ? <span className="text-[12px] text-[#737373]">{e.period}</span> : null}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}
      </article>
    </main>
  )
}
