import { describe, expect, it } from 'vitest'
import { cvProfileSchema, isAllowedCvHref } from './schema'

describe('isAllowedCvHref', () => {
  it.each([
    ['https://github.com/Taiki0807', true],
    ['mailto:hosokawa.dev@gmail.com', true],
    ['http://example.com', false],
    ['javascript:alert(1)', false],
    ['mailto:', false],
    ['https://exa mple.com', false],
  ])('%s → %s', (href, ok) => {
    expect(isAllowedCvHref(href)).toBe(ok)
  })
})

describe('cvProfileSchema', () => {
  it('名前だけでも通し、空の項目は空文字にする', () => {
    expect(cvProfileSchema.parse({ name: 'Hosokawa', links: [], education: [] })).toMatchObject({
      headline: '',
      summary: '',
    })
  })
  it('名前なし・危険なリンク・学校名なしの学歴を弾く', () => {
    const bad = [
      { name: ' ', links: [], education: [] },
      { name: 'H', links: [{ label: 'x', href: 'javascript:alert(1)' }], education: [] },
      { name: 'H', links: [], education: [{ school: '', detail: '', period: '' }] },
    ]
    for (const v of bad) expect(cvProfileSchema.safeParse(v).success).toBe(false)
  })
})
