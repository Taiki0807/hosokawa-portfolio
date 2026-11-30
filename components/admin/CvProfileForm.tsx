'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { saveCvProfile } from '@/app/admin/cv/actions'
import type { CvEducation, CvLink } from '@/lib/db/schema'
import { FieldError, Notice, btnGhost, btnPrimary, cardClass, inputClass, labelClass } from './ui'

export type CvProfileDraft = {
  name: string
  headline: string
  location: string
  summary: string
  links: CvLink[]
  education: CvEducation[]
}

export default function CvProfileForm({ initial }: { initial: CvProfileDraft }) {
  const router = useRouter()
  const [v, setV] = useState(initial)
  const [pending, start] = useTransition()
  const [message, setMessage] = useState<{ tone: 'error' | 'success'; text: string } | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const set = <K extends keyof CvProfileDraft>(key: K, value: CvProfileDraft[K]) =>
    setV((x) => ({ ...x, [key]: value }))
  const setLink = (i: number, patch: Partial<CvLink>) =>
    set(
      'links',
      v.links.map((l, j) => (j === i ? { ...l, ...patch } : l))
    )
  const setEdu = (i: number, patch: Partial<CvEducation>) =>
    set(
      'education',
      v.education.map((e, j) => (j === i ? { ...e, ...patch } : e))
    )

  const save = () =>
    start(async () => {
      const res = await saveCvProfile(v)
      setErrors(res.ok ? {} : (res.fieldErrors ?? {}))
      setMessage(
        res.ok ? { tone: 'success', text: '保存しました。' } : { tone: 'error', text: res.error }
      )
      if (res.ok) router.refresh()
    })

  const input = (
    id: string,
    label: string,
    value: string,
    onChange: (value: string) => void,
    errorKey: string,
    placeholder?: string
  ) => (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className={inputClass}
        value={value}
        placeholder={placeholder}
        aria-invalid={Boolean(errors[errorKey])}
        onChange={(e) => onChange(e.target.value)}
      />
      <FieldError message={errors[errorKey]} />
    </div>
  )

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/cv" target="_blank" className="text-brand-500 text-sm font-bold">
          履歴書を開く ↗
        </Link>
        <button type="button" className={btnPrimary} onClick={save} disabled={pending}>
          {pending ? '保存しています…' : '変更を保存'}
        </button>
      </div>
      {message ? <Notice tone={message.tone}>{message.text}</Notice> : null}

      <section className={`${cardClass} flex flex-col gap-4 p-6 sm:p-8`}>
        <h2 className="text-ink-950 text-lg font-black">見出し</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {input('cv-name', '名前', v.name, (x) => set('name', x), 'name')}
          {input(
            'cv-location',
            '所在地（任意）',
            v.location,
            (x) => set('location', x),
            'location',
            '例：Tokyo'
          )}
        </div>
        {input(
          'cv-headline',
          '肩書き（任意）',
          v.headline,
          (x) => set('headline', x),
          'headline',
          '例：Full-stack Engineer'
        )}
        <div>
          <label className={labelClass} htmlFor="cv-summary">
            自己紹介（任意）
          </label>
          <textarea
            id="cv-summary"
            rows={5}
            className={`${inputClass} resize-y`}
            value={v.summary}
            onChange={(e) => set('summary', e.target.value)}
          />
          <FieldError message={errors.summary} />
        </div>
      </section>

      <section className={`${cardClass} flex flex-col gap-4 p-6 sm:p-8`}>
        <h2 className="text-ink-950 text-lg font-black">連絡先・リンク</h2>
        {v.links.map((l, i) => (
          <div key={i} className="grid items-start gap-3 sm:grid-cols-[1fr_1.4fr_auto]">
            {input(
              `cv-link-label-${i}`,
              '表示する文字',
              l.label,
              (x) => setLink(i, { label: x }),
              `links.${i}.label`,
              '例：github.com/Taiki0807'
            )}
            {input(
              `cv-link-href-${i}`,
              'URL（https:// か mailto:）',
              l.href,
              (x) => setLink(i, { href: x }),
              `links.${i}.href`,
              'https://…'
            )}
            <button
              aria-label={`リンク「${l.label || '未入力'}」を削除`}
              type="button"
              className="text-danger-600 mt-7 text-xs font-bold"
              onClick={() =>
                set(
                  'links',
                  v.links.filter((_, j) => j !== i)
                )
              }
            >
              削除
            </button>
          </div>
        ))}
        <button
          type="button"
          className={`${btnGhost} w-fit`}
          onClick={() => set('links', [...v.links, { label: '', href: '' }])}
        >
          ＋ リンクを追加
        </button>
      </section>

      <section className={`${cardClass} flex flex-col gap-4 p-6 sm:p-8`}>
        <h2 className="text-ink-950 text-lg font-black">学歴</h2>
        {v.education.length === 0 ? (
          <p className="text-ink-600 text-sm">
            学歴がないときは、履歴書に「学歴」の欄を出しません。
          </p>
        ) : null}
        {v.education.map((e, i) => (
          <div key={i} className="grid items-start gap-3 sm:grid-cols-[1.2fr_1.2fr_0.8fr_auto]">
            {input(
              `cv-edu-school-${i}`,
              '学校名',
              e.school,
              (x) => setEdu(i, { school: x }),
              `education.${i}.school`
            )}
            {input(
              `cv-edu-detail-${i}`,
              '学部・学科など（任意）',
              e.detail,
              (x) => setEdu(i, { detail: x }),
              `education.${i}.detail`
            )}
            {input(
              `cv-edu-period-${i}`,
              '期間（任意）',
              e.period,
              (x) => setEdu(i, { period: x }),
              `education.${i}.period`,
              '例：2016 – 2020'
            )}
            <button
              aria-label={`学歴「${e.school || '未入力'}」を削除`}
              type="button"
              className="text-danger-600 mt-7 text-xs font-bold"
              onClick={() =>
                set(
                  'education',
                  v.education.filter((_, j) => j !== i)
                )
              }
            >
              削除
            </button>
          </div>
        ))}
        <button
          type="button"
          className={`${btnGhost} w-fit`}
          onClick={() => set('education', [...v.education, { school: '', detail: '', period: '' }])}
        >
          ＋ 学歴を追加
        </button>
      </section>

      <p className="text-ink-600 text-xs leading-[1.8]">
        職歴は「職務経歴」、スキルと資格は「スキル・資格」、プロジェクトは「成果物・ブログ」で公開中のものを、そのまま履歴書に出します。
      </p>
    </div>
  )
}
