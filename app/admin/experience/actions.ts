'use server'

import { updateTag } from 'next/cache'
import { ownerAction } from '@/lib/admin/action'
import { getDb } from '@/lib/db/client'
import { experiences } from '@/lib/db/schema'
import { CACHE_TAGS } from '@/lib/cache-tags'
import { experienceListSchema } from '@/lib/experience/schema'

/** 一覧ごと保存する（並び順は送られてきた順）。D1 ではバッチが原子的 */
export const saveExperiences = ownerAction(experienceListSchema, async (input) => {
  const db = getDb()
  const statements = [
    db.delete(experiences),
    ...(input.experiences.length
      ? [db.insert(experiences).values(input.experiences.map((e, sort) => ({ ...e, sort })))]
      : []),
  ]
  await db.batch(statements as unknown as Parameters<typeof db.batch>[0])
  updateTag(CACHE_TAGS.experience)
  return null
})
