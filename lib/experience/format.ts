// ホーム（クライアント）でも使うので zod などを読み込まない

/** 期間の表示。開始が未設定なら null */
export function formatPeriod(startOn: string | null, endOn: string | null, present: string) {
  if (!startOn) return null
  const fmt = (d: string) => d.replace('-', '.')
  return `${fmt(startOn)} — ${endOn ? fmt(endOn) : present}`
}
