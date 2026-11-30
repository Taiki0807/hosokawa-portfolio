import Image from 'next/image'
import Link from 'next/link'
import GlowBackground from './GlowBackground'
import SiteFooter from './SiteFooter'
import { fontVariables } from '@/lib/fonts'
import { HOME_COPY } from '@/config/home'

const NAV = [
  { href: '/#about', label: 'ABOUT' },
  { href: '/#projects', label: 'PROJECTS' },
  { href: '/#contact', label: 'CONTACT' },
]

/** ホーム以外のページ（成果物など）の外枠。ホームと同じ背景・ロゴ・フッターを使う */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${fontVariables} relative min-h-screen overflow-clip bg-[#fbfafd] text-[#111114]`}
      style={{ fontFamily: "var(--font-inter), var(--font-sans), 'Hiragino Sans', sans-serif" }}
    >
      <GlowBackground />
      <header className="relative mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-4 pt-8 sm:px-8 lg:px-12">
        <Link href="/" aria-label="Hosokawa Lab ホームへ">
          <Image
            src="/logo-lockup.svg"
            alt=""
            width={124}
            height={36}
            priority
            className="h-9 w-auto"
          />
        </Link>
        <nav aria-label="Site" className="flex flex-wrap gap-6 text-xs font-bold tracking-[.12em]">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-[#55556a] hover:text-[#111114]">
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <div className="relative">{children}</div>
      <SiteFooter tagline={HOME_COPY.ja.footTag} />
    </div>
  )
}
