import ExperienceForm from '@/components/admin/ExperienceForm'
import { PageHeader } from '@/components/admin/ui'
import { readExperiences } from '@/lib/experience/queries'

export default async function ExperienceAdminPage() {
  const rows = await readExperiences()
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="職務経歴"
        description="ホームの「Experience」に、上から順に表示します。期間の開始が空のときは期間を、会社名が空のときは会社名を表示しません。"
      />
      <ExperienceForm
        initial={rows.map((r) => ({
          startOn: r.startOn ?? '',
          endOn: r.endOn ?? '',
          titleJa: r.titleJa,
          titleEn: r.titleEn,
          orgJa: r.orgJa,
          orgEn: r.orgEn,
          descJa: r.descJa,
          descEn: r.descEn,
          tags: r.tags.join(', '),
          location: r.location,
          bullets: r.bullets.join('\n'),
        }))}
      />
    </>
  )
}
