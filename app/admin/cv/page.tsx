import CvProfileForm from '@/components/admin/CvProfileForm'
import { PageHeader } from '@/components/admin/ui'
import { readCvProfile } from '@/lib/cv/queries'

export default async function CvAdminPage() {
  const row = await readCvProfile()
  return (
    <>
      <PageHeader
        eyebrow="CV"
        title="履歴書"
        description="履歴書（/cv）の見出し・自己紹介・連絡先・学歴を編集します。"
      />
      <CvProfileForm
        initial={{
          name: row?.name ?? '',
          headline: row?.headline ?? '',
          location: row?.location ?? '',
          summary: row?.summary ?? '',
          links: row?.links ?? [],
          education: row?.education ?? [],
        }}
      />
    </>
  )
}
