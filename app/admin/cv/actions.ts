'use server'

import { updateTag } from 'next/cache'
import { ownerAction } from '@/lib/admin/action'
import { getDb } from '@/lib/db/client'
import { cvProfile } from '@/lib/db/schema'
import { CACHE_TAGS } from '@/lib/cache-tags'
import { cvProfileSchema } from '@/lib/cv/schema'
import { CV_PROFILE_ID } from '@/lib/cv/queries'

export const saveCvProfile = ownerAction(cvProfileSchema, async (input) => {
  await getDb()
    .insert(cvProfile)
    .values({ id: CV_PROFILE_ID, ...input })
    .onConflictDoUpdate({ target: cvProfile.id, set: input })
  updateTag(CACHE_TAGS.cv)
  return null
})
