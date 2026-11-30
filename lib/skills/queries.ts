import { unstable_cache } from 'next/cache'
import { asc } from 'drizzle-orm'
import { getDb } from '@/lib/db/client'
import { certifications, skills } from '@/lib/db/schema'
import { CACHE_TAGS, cacheKey } from '@/lib/cache-tags'

export async function readSkillsAndCertifications() {
  const db = getDb()
  const [skillRows, certRows] = await db.batch([
    db.select().from(skills).orderBy(asc(skills.sort), asc(skills.id)),
    db.select().from(certifications).orderBy(asc(certifications.sort), asc(certifications.id)),
  ])
  return { skills: skillRows, certifications: certRows }
}

export const getSkillsAndCertifications = unstable_cache(
  readSkillsAndCertifications,
  cacheKey('skills'),
  {
    tags: [CACHE_TAGS.skills],
  }
)
