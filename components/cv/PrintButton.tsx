'use client'

/** ブラウザの印刷から「PDF に保存」する（印刷用の見た目は globals.css の @media print） */
export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#111114] px-5 text-sm font-semibold text-white"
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
      PDFで保存
    </button>
  )
}
