import Image from 'next/image'
import Link from 'next/link'
import { contact } from '@/data'

/** ホームと成果物ページの共通フッター */
export default function SiteFooter({ tagline }: { tagline: string }) {
  return (
    <footer className="relative border-t border-[rgba(17,17,20,.08)] bg-white/60">
      <div className="mx-auto box-border flex max-w-[1240px] flex-col gap-9 px-4 pt-12 pb-8 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="flex items-center gap-3.5">
            <Image src="/logo-mark.svg" alt="" width={44} height={44} />
            <div>
              <div className="text-lg font-extrabold">
                hosokawa<span className="text-[#6d28d9]">.lab</span>
              </div>
              <div className="mt-0.5 text-[13px] text-[#55556a]">{tagline}</div>
            </div>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-7 text-sm font-medium">
            <Link href="/#about" className="hover:text-[#6d28d9]">
              About
            </Link>
            <Link href="/#experience" className="hover:text-[#6d28d9]">
              Experience
            </Link>
            <Link href="/#certs" className="hover:text-[#6d28d9]">
              Certifications
            </Link>
            <Link href="/#projects" className="hover:text-[#6d28d9]">
              Projects
            </Link>
            <Link href="/#contact" className="hover:text-[#6d28d9]">
              Contact
            </Link>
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
                // いま見ているページの先頭へ
                href: '#',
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
  )
}
