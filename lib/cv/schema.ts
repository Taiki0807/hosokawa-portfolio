import { z } from 'zod'

// 履歴書（/cv）の見出し・連絡先・学歴の入力。クライアントとサーバーの両方で使う

const text = (max: number) => z.string().trim().max(max, `${max}文字以内にしてください`).default('')

/** https:// または mailto: だけを許す（javascript: などを入れさせない） */
export function isAllowedCvHref(href: string) {
  return /^https:\/\/[^\s]+$/.test(href) || /^mailto:[^\s@]+@[^\s@]+$/.test(href)
}

export const cvProfileSchema = z.object({
  name: z.string().trim().min(1, '名前を入力してください').max(60, '60文字以内にしてください'),
  headline: text(120),
  location: text(60),
  summary: text(1200),
  links: z
    .array(
      z.object({
        label: z.string().trim().min(1, '表示する文字を入力してください').max(60),
        href: z
          .string()
          .trim()
          .refine(isAllowedCvHref, 'https:// か mailto: で始まるURLを入れてください'),
      })
    )
    .max(8),
  education: z
    .array(
      z.object({
        school: z.string().trim().min(1, '学校名を入力してください').max(80),
        detail: text(120),
        period: text(40),
      })
    )
    .max(8),
})

export type CvProfileInput = z.infer<typeof cvProfileSchema>
