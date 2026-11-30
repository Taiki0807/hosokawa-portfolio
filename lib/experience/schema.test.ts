import { describe, expect, it } from 'vitest'
import { formatPeriod } from './format'
import { experienceItemSchema, splitLines, splitTags } from './schema'

const base = { titleJa: '業務システムエンジニア' }

describe('experienceItemSchema', () => {
  it('役職だけでも通し、空の期間は null にする', () => {
    const r = experienceItemSchema.parse({ ...base, startOn: '', endOn: '' })
    expect(r).toMatchObject({ startOn: null, endOn: null, titleEn: '', tags: [] })
  })
  it('YYYY-MM 以外・終了だけ・逆順の期間・空の役職を弾く', () => {
    const bad = [
      { ...base, startOn: '2022/04' },
      { ...base, startOn: '2022-13' },
      { ...base, endOn: '2023-03' },
      { ...base, startOn: '2023-04', endOn: '2022-03' },
      { titleJa: ' ' },
    ]
    for (const v of bad) expect(experienceItemSchema.safeParse(v).success).toBe(false)
  })
  it('開始だけ（現在まで）と、同じ月の開始・終了は通す', () => {
    expect(experienceItemSchema.safeParse({ ...base, startOn: '2022-04' }).success).toBe(true)
    expect(
      experienceItemSchema.safeParse({ ...base, startOn: '2022-04', endOn: '2022-04' }).success
    ).toBe(true)
  })
})

describe('splitTags', () => {
  it('読点とカンマで分け、空と重複を除く', () => {
    expect(splitTags('C#, Oracle、 SQL,,C#')).toEqual(['C#', 'Oracle', 'SQL'])
  })
})

describe('splitLines', () => {
  it('1 行に 1 つにし、空行と行頭の記号を除く', () => {
    expect(splitLines('- 設計を担当\n\n・ テストを整備\n  レビュー  ')).toEqual([
      '設計を担当',
      'テストを整備',
      'レビュー',
    ])
  })
})

describe('formatPeriod', () => {
  it('開始がなければ null、終了がなければ「現在」', () => {
    expect(formatPeriod(null, null, '現在')).toBeNull()
    expect(formatPeriod('2022-04', null, '現在')).toBe('2022.04 — 現在')
    expect(formatPeriod('2020-04', '2022-03', 'Present')).toBe('2020.04 — 2022.03')
  })
})
