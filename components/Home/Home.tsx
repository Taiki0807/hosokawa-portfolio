import HomeView, { type HomeData } from '@/components/Home/HomeView'
import { getSkillsAndCertifications } from '@/lib/skills/queries'
import { getExperiences } from '@/lib/experience/queries'
import { getMergedProjects } from '@/lib/posts'
import { about } from '@/data'
import { fontVariables } from '@/lib/fonts'
import { toProjectCard } from '@/lib/project-cards'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** 'YYYY-MM' / 'YYYY-MM-DD' → 'Mar 2026'。未設定なら空 */
function monthLabel(date: string | null) {
  if (!date) return ''
  const [year, month] = date.split('-')
  const label = MONTHS[Number(month) - 1]
  return label ? `${label} ${year}` : date
}

const statOf = (label: string) => about.stats.find((s) => s.label === label)?.number

const Home = async () => {
  const [{ skills, certifications }, projects, experience] = await Promise.all([
    getSkillsAndCertifications(),
    getMergedProjects(),
    getExperiences(),
  ])

  const certs = certifications.map((c) => ({
    name: c.name,
    issuer: c.issuer,
    earnedOn: c.earnedOn ?? '',
    date: monthLabel(c.earnedOn),
    professional: /professional/i.test(c.name),
    badgeUrl: c.badgeUrl,
    credentialUrl: c.credentialUrl,
  }))
  // 取得日がいちばん新しい資格（About の飾りカード）
  const latest = [...certs]
    .filter((c) => c.earnedOn)
    .sort((a, b) => (a.earnedOn < b.earnedOn ? 1 : -1))[0]

  const years = statOf('年の業務経験')
  const tech = statOf('使用技術')

  const data: HomeData = {
    // 英語の欄が空なら日本語を出す
    experience: experience.map((e) => ({
      startOn: e.startOn,
      endOn: e.endOn,
      title: { ja: e.titleJa, en: e.titleEn || e.titleJa },
      org: e.orgJa ? { ja: e.orgJa, en: e.orgEn || e.orgJa } : null,
      desc: { ja: e.descJa, en: e.descEn || e.descJa },
      tags: e.tags,
    })),
    skills: skills.map((s) => ({
      name: s.name,
      description: s.description,
      practical: s.category !== 'learning',
    })),
    certs,
    latestCert: latest ? { name: latest.name, issuer: latest.issuer, date: latest.date } : null,
    statsPill: years && tech ? `${years} years · ${tech} tech` : null,
    projects: projects.map(toProjectCard),
  }

  return (
    <div className={fontVariables}>
      <HomeView data={data} />
    </div>
  )
}

export default Home
