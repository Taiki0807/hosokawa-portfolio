import { expect, test } from './fixtures'

test('URL 名にリンクを入れても案内に従って保存でき、公開ページにリンクのボタンが出る', async ({
  page,
  ownerContext,
}) => {
  void ownerContext
  const slug = `e2e-work-${Date.now()}`
  await page.goto('/admin/works/new?kind=project')
  await page.getByPlaceholder('タイトル').fill('E2E の成果物')

  const slugInput = page.getByLabel(/ページの URL 名/)
  await slugInput.fill('https://example.com/e2e')
  await expect(page.getByText('外部サイトの URL は「リンク」欄に入れます')).toBeVisible()
  await page.getByRole('button', { name: 'リンク欄に移す' }).click()
  await expect(page.getByLabel(/^リンク/)).toHaveValue('https://example.com/e2e')

  await slugInput.fill(slug)
  await page.getByLabel('または絵文字').fill('🎮')
  await page.getByRole('button', { name: '下書き保存' }).click()
  await expect(page.getByText('下書きとして保存しました。')).toBeVisible()

  await page.getByRole('button', { name: '公開する' }).click()
  await expect(page.getByText('公開しました。')).toBeVisible()

  await page.goto(`/projects/${slug}`)
  const link = page.getByRole('link', { name: /サイトを見る/ })
  await expect(link).toHaveAttribute('href', 'https://example.com/e2e')

  // ホームの成果物一覧に、入れたアイコンで出る
  await page.goto('/')
  const card = page.locator('#projects a', { hasText: 'E2E の成果物' })
  await expect(card.getByText('🎮')).toBeVisible()
})

test('つみノートは管理画面（D1）の記事として表示され、編集画面から開ける', async ({
  page,
  ownerContext,
}) => {
  void ownerContext
  await page.goto('/projects/tsumi-note')
  await expect(page.getByRole('heading', { name: 'つみノート', level: 1 })).toBeVisible()
  await expect(page.getByRole('link', { name: /サイトを見る/ })).toHaveAttribute(
    'href',
    'https://tsumi-note.hosokawa-lab.dev/'
  )
  await page.goto('/admin/works?kind=project')
  await expect(page.getByText('つみノート', { exact: true })).toBeVisible()
})

test('ホームは日本語と英語を切り替えられ、選んだ言語を覚えている', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 2, name: /初めまして/ })).toBeVisible()
  await page.getByRole('group', { name: 'Language' }).getByRole('button', { name: 'EN' }).click()
  await expect(page.getByRole('heading', { level: 2, name: /Hi, I'm/ })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await page.reload()
  await expect(page.getByRole('heading', { level: 2, name: /Hi, I'm/ })).toBeVisible()
  await page.getByRole('group', { name: 'Language' }).getByRole('button', { name: 'JA' }).click()
  await expect(page.getByRole('heading', { level: 2, name: /初めまして/ })).toBeVisible()
})

test('履歴書は管理画面で編集でき、/cv に職歴の箇条書き・学歴と一緒に出る', async ({
  page,
  ownerContext,
}) => {
  void ownerContext
  await page.goto('/admin/cv')
  await expect(page.getByLabel('名前')).toHaveValue('Hosokawa')
  await page.getByLabel('肩書き（任意）').fill('E2E Engineer')
  await page.getByRole('button', { name: '＋ 学歴を追加' }).click()
  await page.getByLabel('学校名').fill('E2E 大学')
  await page.getByLabel('期間（任意）').fill('2016 – 2020')
  await page.getByRole('button', { name: '＋ リンクを追加' }).click()
  await page.getByLabel('表示する文字').last().fill('悪いリンク')
  await page.getByLabel('URL（https:// か mailto:）').last().fill('javascript:alert(1)')
  await page.getByRole('button', { name: '変更を保存' }).click()
  await expect(page.getByText('https:// か mailto: で始まるURLを入れてください')).toBeVisible()
  await page.getByRole('button', { name: 'リンク「悪いリンク」を削除' }).click()
  await page.getByRole('button', { name: '変更を保存' }).click()
  await expect(page.getByText('保存しました。')).toBeVisible()

  await page.goto('/admin/experience')
  const first = page.locator('section').filter({ hasText: '業務システムエンジニア' }).first()
  await first.getByLabel('勤務地（任意）').fill('東京')
  await first
    .getByLabel('やったこと（1行に1つ・任意）')
    .fill('- 受発注の画面を担当\n- テストを整備')
  await page.getByRole('button', { name: '変更を保存' }).first().click()
  await expect(page.getByText('保存しました。')).toBeVisible()

  // ホームの「履歴書」から開ける
  await page.goto('/')
  await page.getByRole('link', { name: '履歴書' }).click()
  // 開発サーバーは初回に /cv をコンパイルするので待つ
  await expect(page).toHaveURL(/\/cv$/, { timeout: 30_000 })
  await expect(page.getByRole('heading', { name: 'Hosokawa', level: 1 })).toBeVisible()
  await expect(page.getByText('E2E Engineer')).toBeVisible()
  await expect(page.getByText('受発注の画面を担当')).toBeVisible()
  await expect(page.getByText('E2E 大学')).toBeVisible()
  await expect(page.getByRole('link', { name: '悪いリンク' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'PDFで保存' })).toBeVisible()
})

test('職務経歴を管理画面で追加・並べ替えすると、ホームに期間と会社名つきで出る', async ({
  page,
  ownerContext,
}) => {
  void ownerContext
  await page.goto('/admin/experience')
  // マイグレーションで移した 1 件
  await expect(page.getByLabel('役職', { exact: true }).first()).toHaveValue(
    '業務システムエンジニア'
  )

  await page.getByRole('button', { name: '＋ 経歴を追加' }).click()
  const second = page.locator('section').filter({ hasText: '（役職未入力）' })
  await second.getByLabel('開始（YYYY-MM）').fill('2020-04')
  await second.getByLabel('終了（YYYY-MM・空なら「現在」）').fill('2019-03')
  await second.getByLabel('役職', { exact: true }).fill('E2E エンジニア')
  await page.getByRole('button', { name: '変更を保存' }).first().click()
  await expect(page.getByText('終了は開始より後にしてください')).toBeVisible()

  const added = page.locator('section').filter({ hasText: 'E2E エンジニア' })
  await added.getByLabel('終了（YYYY-MM・空なら「現在」）').fill('2022-03')
  await added.getByLabel('会社名（任意）').fill('E2E 株式会社')
  await added.getByLabel('使った技術（カンマ区切り）').fill('Go, AWS')
  await page.getByRole('button', { name: 'E2E エンジニアを上へ' }).click()
  await page.getByRole('button', { name: '変更を保存' }).first().click()
  await expect(page.getByText('保存しました。')).toBeVisible()

  await page.goto('/')
  const rows = page.locator('#experience .hl-row')
  await expect(rows.first()).toContainText('E2E エンジニア · E2E 株式会社')
  await expect(rows.first()).toContainText('2020.04 — 2022.03')
  await expect(rows.nth(1)).toContainText('業務システムエンジニア')
})

test('PC 幅では左の自己紹介が固定され、右だけがスクロールする', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.mouse.wheel(0, 1800)
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(1000)
  const top = await page.evaluate(
    () => document.querySelector('header')!.getBoundingClientRect().top
  )
  expect(top).toBe(0)
  await expect(page.getByRole('heading', { name: 'Hosokawa', level: 1 })).toBeInViewport()
})
