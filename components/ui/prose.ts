export const proseClassName =
  'prose max-w-none ' +
  'prose-headings:text-ink-950 prose-headings:font-black ' +
  'prose-h2:text-[20px] prose-h3:font-mono prose-h3:text-base ' +
  'prose-p:text-ink-600 prose-p:leading-[1.95] ' +
  'prose-strong:text-ink-950 ' +
  'prose-a:text-brand-500 ' +
  'prose-li:text-ink-600 prose-li:marker:text-brand-400 ' +
  'prose-code:rounded-md prose-code:bg-surface-0 prose-code:border prose-code:border-surface-200 ' +
  'prose-code:text-brand-700 prose-code:font-bold prose-code:px-2 prose-code:py-0.5 ' +
  'prose-code:before:content-none prose-code:after:content-none ' +
  // 直前のprose-code(インラインコードの"チップ"風スタイル)は
  // pre内のcodeにも当たってしまうため、コードブロックの見た目は個別にリセットして
  // ライトなカード風に統一する(デフォルトのTailwind Typographyの黒背景を避ける)。
  'prose-pre:bg-surface-0 prose-pre:border prose-pre:border-surface-200 prose-pre:text-ink-950 ' +
  'prose-pre:rounded-xl prose-pre:shadow-none ' +
  '[&_pre_code]:bg-transparent [&_pre_code]:border-none [&_pre_code]:p-0 [&_pre_code]:rounded-none ' +
  '[&_pre_code]:font-normal [&_pre_code]:text-inherit'

/** デザイン「Grid & Glow」の記事本文（成果物ページ） */
export const articleProseClassName =
  'prose max-w-none ' +
  'prose-headings:text-[#111114] prose-headings:font-extrabold prose-headings:tracking-[-0.02em] ' +
  'prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-[24px] prose-h3:text-[18px] ' +
  'prose-p:text-[#44445a] prose-p:leading-[1.9] ' +
  'prose-strong:text-[#111114] ' +
  'prose-a:text-[#6d28d9] prose-a:underline-offset-4 ' +
  'prose-li:text-[#44445a] prose-li:marker:text-[#a86cff] ' +
  'prose-th:text-[#111114] prose-td:text-[#44445a] ' +
  'prose-hr:border-[rgba(17,17,20,.08)] ' +
  'prose-code:rounded-md prose-code:bg-[#f3f0fa] prose-code:text-[#4c3a8a] prose-code:font-medium ' +
  'prose-code:px-1.5 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none ' +
  '[&_code]:font-[family-name:var(--font-jetbrains),ui-monospace,monospace] ' +
  'prose-pre:bg-[#111114] prose-pre:text-[#e7e5f0] prose-pre:rounded-2xl prose-pre:shadow-none ' +
  '[&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:rounded-none [&_pre_code]:text-inherit ' +
  'prose-img:rounded-2xl ' +
  // 幅の狭い画面では、表を詰めずに横スクロールさせる
  '[&_table]:block [&_table]:overflow-x-auto [&_th]:whitespace-nowrap [&_td]:min-w-[8em]'
