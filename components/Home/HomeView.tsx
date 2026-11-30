'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { HOME_COPY, type Lang } from '@/config/home'
import { formatPeriod } from '@/lib/experience/format'
import { contact } from '@/data'

export type HomeData = {
  experience: {
    startOn: string | null
    endOn: string | null
    title: Record<Lang, string>
    org: Record<Lang, string> | null
    desc: Record<Lang, string>
    tags: string[]
  }[]
  skills: { name: string; description: string; practical: boolean }[]
  certs: {
    name: string
    date: string
    professional: boolean
    badgeUrl: string | null
    credentialUrl: string | null
  }[]
  latestCert: { name: string; issuer: string; date: string } | null
  statsPill: string | null
  projects: {
    slug: string
    title: Record<Lang, string>
    desc: Record<Lang, string>
    label: Record<Lang, string>
    meta: string
    bg: string
    fg: string
    tags: string[]
    icon: { image: string } | { text: string } | null
  }[]
}

const SECTIONS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'certs', label: 'CERTIFICATIONS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'contact', label: 'CONTACT' },
] as const

const LANG_KEY = 'home-lang'
const mono = { fontFamily: 'var(--font-jetbrains), ui-monospace, monospace' }

function ArrowUpRight({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

/** 履歴書 CSV（Excel で文字化けしないよう BOM 付き UTF-8） */
function downloadResumeCsv(lang: Lang, data: HomeData) {
  const t = HOME_COPY[lang]
  const q = (v: string) => `"${v.replace(/"/g, '""')}"`
  const rows: string[][] = [['Section', 'Title', 'Organization', 'Period', 'Details']]
  rows.push([
    'Profile',
    'Hosokawa',
    '',
    '',
    `${t.role} / ${contact.email} / ${contact.github.replace('https://', '')}`,
  ])
  for (const e of data.experience) {
    rows.push([
      t.csvSections.experience,
      e.title[lang],
      e.org?.[lang] ?? '',
      formatPeriod(e.startOn, e.endOn, t.present) ?? '',
      `${e.desc[lang]} (${e.tags.join(', ')})`,
    ])
  }
  for (const s of data.skills) {
    rows.push([
      t.csvSections.skill,
      s.name,
      s.practical ? t.practical : t.learning,
      '',
      s.description,
    ])
  }
  for (const c of data.certs) {
    rows.push([
      t.csvSections.cert,
      c.name,
      c.professional ? 'PROFESSIONAL' : 'ASSOCIATE',
      c.date,
      c.credentialUrl ?? '',
    ])
  }
  for (const p of data.projects) {
    rows.push([
      t.csvSections.project,
      p.title[lang],
      '',
      '',
      `${p.desc[lang]} (${p.tags.join(', ')})`,
    ])
  }
  const csv = '﻿' + rows.map((r) => r.map(q).join(',')).join('\r\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `hosokawa_resume_${lang}.csv`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

type FormState = { name: string; email: string; subject: string; message: string; website: string }
const emptyForm: FormState = { name: '', email: '', subject: '', message: '', website: '' }

function ContactForm({ lang }: { lang: Lang }) {
  const t = HOME_COPY[lang]
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('failed')
      setStatus('sent')
      setForm(emptyForm)
    } catch {
      setStatus('error')
    }
  }

  const label = 'flex flex-col gap-2 text-[13px] font-semibold text-[#c8c8d4]'
  return (
    <form onSubmit={submit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* スパム対策のハニーポット（人には見えない欄。入力があれば送信を破棄する） */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="hl-website">Website</label>
        <input
          id="hl-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={onChange}
        />
      </div>
      <label className={label}>
        {t.fName}
        <input
          className="hl-field"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={form.name}
          onChange={onChange}
        />
      </label>
      <label className={label}>
        {t.fEmail}
        <input
          className="hl-field"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={onChange}
        />
      </label>
      <label className={`${label} sm:col-span-2`}>
        {t.fSubject}
        <input
          className="hl-field"
          name="subject"
          type="text"
          required
          value={form.subject}
          onChange={onChange}
        />
      </label>
      <label className={`${label} sm:col-span-2`}>
        {t.fMsg}
        <textarea
          className="hl-field h-[140px] resize-y py-3"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={onChange}
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <div className="flex flex-wrap gap-4 text-sm">
          <a href={`mailto:${contact.email}`} className="text-[#c4b5fd] hover:text-white">
            {contact.email}
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c4b5fd] hover:text-white"
          >
            GitHub ↗
          </a>
        </div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="h-12 cursor-pointer rounded-full border-0 bg-[#a86cff] px-[26px] text-[15px] font-bold text-[#111114] disabled:opacity-60"
        >
          {status === 'sending' ? t.sending : `${t.send} →`}
        </button>
      </div>
      <p aria-live="polite" className="text-sm font-medium sm:col-span-2">
        {status === 'sent' ? <span className="text-lime-500">{t.sent}</span> : null}
        {status === 'error' ? <span className="text-red-400">{t.sendError}</span> : null}
      </p>
    </form>
  )
}

export default function HomeView({ data }: { data: HomeData }) {
  const [lang, setLang] = useState<Lang>('ja')
  const [active, setActive] = useState<string>(SECTIONS[0].id)
  const t = HOME_COPY[lang]

  // 選んだ言語を覚えておく（読み書きできない環境でも表示は日本語で動く）
  useEffect(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem(LANG_KEY)
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 保存済みの言語を初回だけ反映する
    if (saved === 'en') setLang('en')
  }, [])
  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {}
  }, [lang])

  // いま読んでいるセクションをナビで示す
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    )
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -60% 0px' }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const practical = data.skills.filter((s) => s.practical)
  const learning = data.skills.filter((s) => !s.practical)
  const skillGroups = [
    { label: t.practical, color: '#55556a', items: practical },
    { label: t.learning, color: '#6d28d9', items: learning },
  ].filter((g) => g.items.length > 0)

  const langButton = (value: Lang, text: string) => (
    <button
      type="button"
      onClick={() => setLang(value)}
      aria-pressed={lang === value}
      className={`h-[30px] min-w-10 cursor-pointer rounded-full border-0 px-3 text-xs font-bold ${
        lang === value ? 'bg-[#111114] text-white' : 'bg-transparent text-[#55556a]'
      }`}
    >
      {text}
    </button>
  )

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-[#fbfafd] text-[#111114]"
      style={{ fontFamily: "var(--font-inter), var(--font-sans), 'Hiragino Sans', sans-serif" }}
    >
      <div className="hl-fluid" aria-hidden="true">
        <div className="hl-blob hl-b1" />
        <div className="hl-blob hl-b2" />
        <div className="hl-blob hl-b5" />
        <div className="hl-blob hl-b6" />
        <div className="hl-blob hl-b7" />
      </div>
      <div className="hl-grid" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 gap-8 px-4 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-12">
        <header className="flex flex-col justify-center pt-10 lg:sticky lg:top-0 lg:h-screen lg:self-start lg:overflow-y-auto lg:py-16">
          <div className="flex flex-col gap-[18px]">
            <div className="flex items-center justify-between gap-3">
              <Image
                src="/logo-lockup.svg"
                alt="Hosokawa Lab"
                width={124}
                height={36}
                priority
                className="h-9 w-auto"
              />
              <div
                role="group"
                aria-label="Language"
                className="flex rounded-full border border-[rgba(17,17,20,.1)] bg-white/85 p-[3px]"
              >
                {langButton('ja', 'JA')}
                {langButton('en', 'EN')}
              </div>
            </div>
            <Image
              src="/avatar.jpg"
              alt="Hosokawa"
              width={104}
              height={104}
              priority
              className="mt-7 h-[104px] w-[104px] rounded-full border-4 border-white object-cover shadow-[0_12px_30px_rgba(79,70,229,.22)]"
            />
            <h1 className="mt-1 text-[44px] leading-[1.05] font-extrabold tracking-[-0.035em] sm:text-[52px]">
              Hosokawa
            </h1>
            <p className="text-xl font-semibold">{t.role}</p>
            <p className="max-w-[360px] text-[15px] leading-[1.8] text-[#55556a]">{t.lead}</p>
            <div className="mt-1 flex flex-wrap gap-2.5">
              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#111114] bg-[#111114] px-5 text-sm font-semibold text-white hover:text-white"
              >
                {t.talk}
                <ArrowUpRight />
              </a>
              <button
                type="button"
                onClick={() => downloadResumeCsv(lang, data)}
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-[rgba(17,17,20,.15)] bg-white/85 px-5 text-sm font-semibold text-[#111114]"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16" />
                </svg>
                {t.resume}
              </button>
            </div>

            <nav aria-label="Sections" className="mt-7 hidden flex-col gap-3.5 lg:flex">
              {SECTIONS.map((s) => {
                const on = active === s.id
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    aria-current={on ? 'location' : undefined}
                    className={`group flex items-center gap-4 text-xs font-bold tracking-[.12em] transition-colors ${
                      on ? 'text-[#111114]' : 'text-[#6b6b80] hover:text-[#111114]'
                    }`}
                  >
                    <span
                      className={`h-px transition-all ${
                        on ? 'w-16 bg-[#111114]' : 'w-8 bg-[#b8b8c6] group-hover:w-12'
                      }`}
                    />
                    {s.label}
                  </a>
                )
              })}
            </nav>
          </div>
        </header>

        <main className="flex flex-col gap-24 pt-6 pb-20 lg:gap-[104px] lg:pt-[72px]">
          <section id="about" className="flex scroll-mt-8 flex-col gap-6">
            <div className="relative flex flex-wrap items-start gap-4 sm:block sm:h-[140px]">
              <div className="flex w-[240px] -rotate-3 items-center gap-3 rounded-2xl border border-[rgba(17,17,20,.08)] bg-white px-4 py-3.5 shadow-[0_12px_32px_rgba(40,20,80,.08)] sm:absolute sm:top-2.5 sm:left-0">
                <Image
                  src="/avatar.jpg"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <div className="text-sm font-bold">Hosokawa</div>
                  <div className="text-[11px] text-[#6b6b80]">{t.cardSub}</div>
                </div>
              </div>
              {data.latestCert ? (
                <div className="w-[220px] rotate-[4deg] rounded-2xl bg-[#7c3aed] px-4 py-3.5 text-white shadow-[0_16px_36px_rgba(109,40,217,.25)] sm:absolute sm:top-[26px] sm:left-[260px]">
                  <div className="text-[11px] opacity-90">{t.latestCert}</div>
                  <div className="mt-0.5 text-[15px] font-bold">{data.latestCert.name}</div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {data.latestCert.issuer ? (
                      <span className="rounded-full bg-white px-[9px] py-[3px] text-[11px] text-[#4c1d95]">
                        {data.latestCert.issuer}
                      </span>
                    ) : null}
                    <span className="rounded-full bg-white px-[9px] py-[3px] text-[11px] text-[#4c1d95]">
                      {data.latestCert.date}
                    </span>
                  </div>
                </div>
              ) : null}
              {data.statsPill ? (
                <div className="-rotate-2 rounded-full bg-[#111114] px-4 py-2.5 text-[13px] font-semibold text-white sm:absolute sm:top-1 sm:right-0">
                  {data.statsPill}
                </div>
              ) : null}
            </div>
            <h2 className="text-[40px] leading-[1.1] font-extrabold tracking-[-0.035em] whitespace-pre-line sm:text-[52px]">
              {t.hello}
            </h2>
            <p className="text-base leading-[1.9] text-[#44445a]">{t.about}</p>
          </section>

          {data.experience.length > 0 ? (
            <section id="experience" className="flex scroll-mt-8 flex-col gap-3">
              <h3 className="mb-2 text-xs font-bold tracking-[.14em] text-[#6d28d9]">{t.hExp}</h3>
              {data.experience.map((e, i) => {
                const period = formatPeriod(e.startOn, e.endOn, t.present)
                return (
                  <div
                    key={i}
                    className={`hl-row grid grid-cols-1 gap-2 rounded-2xl border border-transparent p-5 ${
                      period ? 'sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-5' : ''
                    }`}
                  >
                    {period ? (
                      <div className="pt-1 text-xs text-[#6b6b80]" style={mono}>
                        {period}
                      </div>
                    ) : null}
                    <div className="flex flex-col gap-2">
                      <div className="text-[17px] font-bold">
                        {e.title[lang]}
                        {e.org ? <span className="text-[#6d28d9]"> · {e.org[lang]}</span> : null}
                      </div>
                      <p className="text-sm leading-[1.75] text-[#55556a]">{e.desc[lang]}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {e.tags.map((tg) => (
                          <span
                            key={tg}
                            className="rounded-full bg-[#efe7ff] px-2.5 py-1 text-xs font-semibold text-[#6d28d9]"
                          >
                            {tg}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              })}
            </section>
          ) : null}

          {skillGroups.length > 0 ? (
            <section id="skills" className="flex scroll-mt-8 flex-col gap-5">
              <h3 className="text-xs font-bold tracking-[.14em] text-[#6d28d9]">SKILLS</h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {skillGroups.map((g) => (
                  <div
                    key={g.label}
                    className="hl-card rounded-2xl border border-[rgba(17,17,20,.08)] bg-white/75 p-5"
                  >
                    <div className="text-xs font-semibold" style={{ color: g.color }}>
                      {g.label}
                    </div>
                    <ul className="mt-2.5 flex flex-col gap-2 text-sm leading-[1.6]">
                      {g.items.map((s) => (
                        <li key={s.name}>
                          <b>{s.name}</b>
                          {s.description ? (
                            <span className="text-[#55556a]"> — {s.description}</span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {data.certs.length > 0 ? (
            <section id="certs" className="flex scroll-mt-8 flex-col gap-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="flex items-center gap-2.5 text-[13px] font-bold tracking-[.14em] text-[#4f46e5]">
                  <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
                    <path d="M8 0 0 9h6l-1 7 9-10H8z" fill="#4f46e5" />
                  </svg>
                  CERTIFICATIONS
                </h3>
                <span className="text-xs text-[#6b6b80]">{t.credNote}</span>
              </div>
              <div className="relative grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-4">
                <div
                  className="absolute top-[66px] right-[16.6%] left-[16.6%] hidden h-0.5 bg-[#a5a0f0] sm:block"
                  aria-hidden="true"
                />
                {data.certs.map((c) => {
                  const ring = c.professional
                    ? 'linear-gradient(200deg,#8b86e8,#a3a3a3 50%,#d4ec7a)'
                    : 'linear-gradient(160deg,#3b2f9e,#7c6ee6)'
                  const badge = (
                    <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white">
                      {c.badgeUrl ? (
                        <span className="relative h-[104px] w-[104px]">
                          <Image
                            src={c.badgeUrl}
                            alt=""
                            fill
                            sizes="104px"
                            className="object-contain"
                          />
                        </span>
                      ) : null}
                    </span>
                  )
                  const ringClass =
                    'block h-[132px] w-[132px] rounded-full p-1.5 shadow-[0_14px_30px_rgba(79,70,229,.18)]'
                  return (
                    <div
                      key={c.name}
                      className="relative z-[1] flex flex-col items-center gap-1.5 text-center"
                    >
                      {c.credentialUrl ? (
                        <a
                          href={c.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${c.name} — Credly`}
                          className={ringClass}
                          style={{ background: ring }}
                        >
                          {badge}
                        </a>
                      ) : (
                        <span className={ringClass} style={{ background: ring }}>
                          {badge}
                        </span>
                      )}
                      <div
                        className={`mt-[22px] text-[13px] font-bold tracking-[.14em] ${
                          c.professional ? 'text-[#5c6b12]' : 'text-[#4f46e5]'
                        }`}
                      >
                        {c.professional ? 'PROFESSIONAL' : 'ASSOCIATE'}
                      </div>
                      <div className="max-w-[200px] text-lg leading-[1.4] font-bold">{c.name}</div>
                      <div className="text-sm text-[#55556a]">{c.date}</div>
                      {c.credentialUrl ? (
                        <a
                          href={c.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hl-cred mt-2 inline-flex h-[34px] items-center gap-1.5 rounded-full border border-[#c7c3f5] bg-white px-3.5 text-xs font-bold text-[#4f46e5]"
                        >
                          {t.verify} ↗
                        </a>
                      ) : null}
                    </div>
                  )
                })}
              </div>
            </section>
          ) : null}

          <section id="projects" className="flex scroll-mt-8 flex-col gap-5">
            <h3 className="text-xs font-bold tracking-[.14em] text-[#6d28d9]">PROJECTS</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.projects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="hl-card flex flex-col overflow-hidden rounded-[20px] border border-[rgba(17,17,20,.08)] bg-white/85 hover:text-[#111114]"
                >
                  <div
                    className="relative box-border flex h-[150px] items-end p-4"
                    style={{
                      backgroundColor: p.bg,
                      backgroundImage:
                        'linear-gradient(rgba(17,17,20,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(17,17,20,.06) 1px,transparent 1px)',
                      backgroundSize: '24px 24px',
                    }}
                  >
                    <span
                      className="flex items-center gap-3 text-[26px] font-extrabold tracking-[-0.03em]"
                      style={{ color: p.fg }}
                    >
                      {p.icon && 'image' in p.icon ? (
                        <Image
                          src={p.icon.image}
                          alt=""
                          width={40}
                          height={40}
                          className="h-10 w-10 object-contain"
                        />
                      ) : p.icon ? (
                        <span aria-hidden="true">{p.icon.text}</span>
                      ) : null}
                      {p.label[lang]}
                    </span>
                    {p.meta ? (
                      <span
                        className="absolute top-3.5 right-3.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] text-[#33334a]"
                        style={mono}
                      >
                        {p.meta}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col gap-2.5 px-5 pt-5 pb-[22px]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[17px] font-bold">{p.title[lang]}</span>
                      <ArrowUpRight size={16} />
                    </div>
                    <p className="flex-1 text-[13.5px] leading-[1.75] text-[#55556a]">
                      {p.desc[lang]}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((tg) => (
                        <span
                          key={tg}
                          className="rounded-md bg-[#f3f0fa] px-[9px] py-1 text-[11px] text-[#4c3a8a]"
                          style={mono}
                        >
                          {tg}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section
            id="contact"
            className="relative flex scroll-mt-8 flex-col gap-6 rounded-3xl bg-[#111114] p-6 text-white sm:p-10"
          >
            <div className="flex flex-col gap-2.5">
              <h3 className="text-[30px] font-extrabold tracking-[-0.03em] sm:text-4xl">
                {t.cTitle}
              </h3>
              <p className="text-[15px] leading-[1.8] text-[#c8c8d4]">{t.cLead}</p>
            </div>
            <ContactForm lang={lang} />
          </section>
        </main>
      </div>

      <footer className="relative border-t border-[rgba(17,17,20,.08)] bg-white/60">
        <div className="mx-auto box-border flex max-w-[1240px] flex-col gap-9 px-4 pt-12 pb-8 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-start justify-between gap-10">
            <div className="flex items-center gap-3.5">
              <Image src="/logo-mark.svg" alt="" width={44} height={44} />
              <div>
                <div className="text-lg font-extrabold">
                  hosokawa<span className="text-[#6d28d9]">.lab</span>
                </div>
                <div className="mt-0.5 text-[13px] text-[#55556a]">{t.footTag}</div>
              </div>
            </div>
            <nav aria-label="Footer" className="flex flex-wrap gap-7 text-sm font-medium">
              <a href="#about" className="hover:text-[#6d28d9]">
                About
              </a>
              <a href="#experience" className="hover:text-[#6d28d9]">
                Experience
              </a>
              <a href="#certs" className="hover:text-[#6d28d9]">
                Certifications
              </a>
              <a href="#projects" className="hover:text-[#6d28d9]">
                Projects
              </a>
              <a href="#contact" className="hover:text-[#6d28d9]">
                Contact
              </a>
            </nav>
            <div className="flex gap-2">
              {[
                {
                  href: contact.github,
                  label: 'GitHub',
                  external: true,
                  path: (
                    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
                  ),
                },
                {
                  href: `mailto:${contact.email}`,
                  label: 'Email',
                  external: false,
                  path: (
                    <>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </>
                  ),
                },
                {
                  href: '#about',
                  label: 'Back to top',
                  external: false,
                  path: <path d="M12 19V5m-6 6 6-6 6 6" />,
                },
              ].map((b) => (
                <a
                  key={b.label}
                  href={b.href}
                  aria-label={b.label}
                  {...(b.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="box-border flex h-11 w-11 items-center justify-center rounded-[10px] border border-[rgba(17,17,20,.12)] bg-white hover:text-[#6d28d9]"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {b.path}
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-4 border-t border-[rgba(17,17,20,.08)] pt-5 text-xs text-[#6b6b80]">
            <span>© {new Date().getFullYear()} Hosokawa. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
