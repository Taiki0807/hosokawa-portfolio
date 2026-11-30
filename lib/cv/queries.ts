import { unstable_cache } from 'next/cache'
import { eq } from 'drizzle-orm'
import { getDb } from '@/lib/db/client'
import { cvProfile } from '@/lib/db/schema'
import { CACHE_TAGS, cacheKey } from '@/lib/cache-tags'

export const CV_PROFILE_ID = 1

export async function readCvProfile() {
  const [row] = await getDb().select().from(cvProfile).where(eq(cvProfile.id, CV_PROFILE_ID))
  return row ?? null
}

export const getCvProfile = unstable_cache(readCvProfile, cacheKey('cv-profile'), {
  tags: [CACHE_TAGS.cv],
})
