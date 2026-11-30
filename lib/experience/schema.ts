import { z } from 'zod'

// 職務経歴の入力（管理画面）。クライアントとサーバーの両方で使う（サーバー側で必ず再検証する）

const yearMonth = z
  .string()
  .trim()
  .default('')
  .refine((v) => v === '' || /^\d{4}-(0[1-9]|1[0-2])$/.test(v), 'YYYY-MM で入力してください')
  .transform((v) => v || null)

const text = (max: number) => z.string().trim().max(max, `${max}文字以内にしてください`).default('')

export const experienceItemSchema = z
  .object({
    startOn: yearMonth,
    endOn: yearMonth,
    titleJa: z.string().trim().min(1, '役職を入力してください').max(80, '80文字以内にしてください'),
    titleEn: text(80),
    orgJa: text(80),
    orgEn: text(80),
    descJa: text(600),
    descEn: text(600),
    tags: z.array(z.string().trim().min(1).max(30)).max(12).default([]),
    // 履歴書（/cv）だけに出す
    location: text(60),
    bullets: z
      .array(z.string().trim().min(1).max(200, '箇条書きは1行200文字以内にしてください'))
      .max(12, '箇条書きは12行までにしてください')
      .default([]),
  })
  .refine((v) => !v.endOn || v.startOn, {
    message: '終了を入れるときは開始も入力してください',
    path: ['startOn'],
  })
  .refine((v) => !v.startOn || !v.endOn || v.startOn <= v.endOn, {
    message: '終了は開始より後にしてください',
    path: ['endOn'],
  })

export const experienceListSchema = z.object({
  experiences: z.array(experienceItemSchema).max(20),
})

/** 'タグ1, タグ2、タグ3' → ['タグ1', 'タグ2', 'タグ3']（重複と空は除く） */
export function splitTags(value: string): string[] {
  return [
    ...new Set(
      value
        .split(/[,、]/)
        .map((t) => t.trim())
        .filter(Boolean)
    ),
  ]
}

/** 1 行に 1 つ（空行と行頭の「- 」「・」は除く） */
export function splitLines(value: string): string[] {
  return value
    .split('\n')
    .map((l) => l.replace(/^\s*(?:[-*・]\s*)?/, '').trim())
    .filter(Boolean)
}
