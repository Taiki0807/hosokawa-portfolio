import { unstable_cache } from 'next/cache'
import { asc } from 'drizzle-orm'
import { getDb } from '@/lib/db/client'
import { experiences } from '@/lib/db/schema'
import { CACHE_TAGS, cacheKey } from '@/lib/cache-tags'

export async function readExperiences() {
  return getDb().select().from(experiences).orderBy(asc(experiences.sort), asc(experiences.id))
}

export const getExperiences = unstable_cache(readExperiences, cacheKey('experience'), {
  tags: [CACHE_TAGS.experience],
})
