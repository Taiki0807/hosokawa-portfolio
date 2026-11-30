'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { saveExperiences } from '@/app/admin/experience/actions'
import { splitTags } from '@/lib/experience/schema'
import { FieldError, Notice, btnGhost, btnPrimary, cardClass, inputClass, labelClass } from './ui'

export type ExperienceDraft = {
  startOn: string
  endOn: string
  titleJa: string
  titleEn: string
  orgJa: string
  orgEn: string
  descJa: string
  descEn: string
  /** カンマ区切り */
  tags: string
}

const empty: ExperienceDraft = {
  startOn: '',
  endOn: '',
  titleJa: '',
  titleEn: '',
  orgJa: '',
  orgEn: '',
  descJa: '',
  descEn: '',
  tags: '',
}

export default function ExperienceForm({ initial }: { initial: ExperienceDraft[] }) {
  const router = useRouter()
  const [items, setItems] = useState(initial)
  const [pending, start] = useTransition()
  const [message, setMessage] = useState<{ tone: 'error' | 'success'; text: string } | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const setItem = (i: number, patch: Partial<ExperienceDraft>) =>
    setItems((xs) => xs.map((x, j) => (j === i ? { ...x, ...patch } : x)))
  const move = (i: number, d: -1 | 1) =>
    setItems((xs) => {
      const next = [...xs]
      ;[next[i], next[i + d]] = [next[i + d], next[i]]
      return next
    })

  const save = () =>
    start(async () => {
      const res = await saveExperiences({
        experiences: items.map((x) => ({ ...x, tags: splitTags(x.tags) })),
      })
      setErrors(res.ok ? {} : (res.fieldErrors ?? {}))
      setMessage(
        res.ok ? { tone: 'success', text: '保存しました。' } : { tone: 'error', text: res.error }
      )
      if (res.ok) router.refresh()
    })

  const saveButton = (
    <button type="button" className={btnPrimary} onClick={save} disabled={pending}>
      {pending ? '保存しています…' : '変更を保存'}
    </button>
  )

  const field = (
    i: number,
    key: keyof ExperienceDraft,
    label: string,
    opts: { placeholder?: string; multiline?: boolean } = {}
  ) => {
    const id = `exp-${key}-${i}`
    const err = errors[`experiences.${i}.${key}`]
    return (
      <div>
        <label className={labelClass} htmlFor={id}>
          {label}
        </label>
        {opts.multiline ? (
          <textarea
            id={id}
            rows={3}
            placeholder={opts.placeholder}
            className={`${inputClass} resize-y`}
            value={items[i][key]}
            aria-invalid={Boolean(err)}
            onChange={(e) => setItem(i, { [key]: e.target.value })}
          />
        ) : (
          <input
            id={id}
            placeholder={opts.placeholder}
            className={inputClass}
            value={items[i][key]}
            aria-invalid={Boolean(err)}
            onChange={(e) => setItem(i, { [key]: e.target.value })}
          />
        )}
        <FieldError message={err} />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-end">{saveButton}</div>
      {message ? <Notice tone={message.tone}>{message.text}</Notice> : null}

      {items.length === 0 ? (
        <p className="text-ink-600 text-sm">まだ職務経歴がありません。</p>
      ) : null}

      {items.map((x, i) => (
        <section key={i} className={`${cardClass} flex flex-col gap-4 p-6 sm:p-8`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-ink-950 text-base font-black">
              {x.titleJa || '（役職未入力）'}
              {x.orgJa ? <span className="text-ink-600 font-bold"> · {x.orgJa}</span> : null}
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                className={btnGhost}
                aria-label={`${x.titleJa || 'この経歴'}を上へ`}
                disabled={i === 0}
                onClick={() => move(i, -1)}
              >
                ↑
              </button>
              <button
                type="button"
                className={btnGhost}
                aria-label={`${x.titleJa || 'この経歴'}を下へ`}
                disabled={i === items.length - 1}
                onClick={() => move(i, 1)}
              >
                ↓
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {field(i, 'startOn', '開始（YYYY-MM）', { placeholder: '例：2022-04' })}
            {field(i, 'endOn', '終了（YYYY-MM・空なら「現在」）', { placeholder: '例：2024-03' })}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {field(i, 'titleJa', '役職')}
            {field(i, 'titleEn', '役職（英語・任意）')}
            {field(i, 'orgJa', '会社名（任意）')}
            {field(i, 'orgEn', '会社名（英語・任意）')}
          </div>
          {field(i, 'descJa', '仕事の内容', { multiline: true })}
          {field(i, 'descEn', '仕事の内容（英語・任意）', { multiline: true })}
          {field(i, 'tags', '使った技術（カンマ区切り）', { placeholder: '例：C#, Oracle, SQL' })}
          <p className="text-ink-600 text-xs">
            英語の欄が空のときは、英語表示でも日本語を出します。
          </p>
          <button
            type="button"
            className="text-danger-600 w-fit text-xs font-bold"
            onClick={() => setItems((xs) => xs.filter((_, j) => j !== i))}
          >
            この経歴を削除
          </button>
        </section>
      ))}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" className={btnGhost} onClick={() => setItems((xs) => [...xs, empty])}>
          ＋ 経歴を追加
        </button>
        {saveButton}
      </div>
    </div>
  )
}
