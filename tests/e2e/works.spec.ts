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

test('履歴書 CSV をダウンロードできる', async ({ page }) => {
  await page.goto('/')
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: '履歴書 CSV' }).click(),
  ])
  expect(download.suggestedFilename()).toBe('hosokawa_resume_ja.csv')
})
