// ホーム（ポートフォリオ）の文言と、DB にない内容。デザイン「Grid & Glow」に合わせる
// スキル・資格・成果物は D1 / MDX から読む（管理画面で編集できる）

export type Lang = 'ja' | 'en'

export const HOME_COPY = {
  ja: {
    role: 'Full-stack Engineer · Tokyo',
    lead: '日々新しい技術を追いかけながら学び続けるエンジニアです。Next.js、クラウド、競技プログラミングを学習中。',
    talk: '問い合わせる',
    resume: '履歴書 CSV',
    cardSub: 'Full-stack Engineer · Tokyo',
    latestCert: 'Latest certification',
    hello: '初めまして、\nHosokawaです。',
    about:
      '業務システム、クラウド、モバイル、インフラ、そして会計まで、幅広い分野に興味を持って学んでいます。異なる分野の知識を掛け合わせることで、他の人とは違う視点と価値でシステムを届けられるエンジニアを目指しています。AWS・Google Cloudの資格で裏付けた知識と、k3s上の対戦基盤やApp Store公開アプリといった個人開発で、アイデアを形にする想像力を磨いています。',
    hExp: '職務経歴',
    present: '現在',
    practical: '実務経験あり',
    learning: '学習中',
    credNote: 'バッジをクリックするとCredlyで認定を確認できます',
    verify: 'Credlyで確認',
    cTitle: '気軽にご連絡ください。',
    cLead: '記事や技術の話題について、お気軽にどうぞ。',
    fName: 'お名前',
    fEmail: 'メールアドレス',
    fSubject: '件名',
    fMsg: 'メッセージ',
    send: 'メッセージを送信',
    sending: '送信しています…',
    sent: '送信しました。ありがとうございます！',
    sendError: '送信に失敗しました。時間をおいて再度お試しください。',
    footTag: '幅広い知識を掛け合わせるエンジニア',
    csvSections: {
      experience: '職務経歴',
      skill: 'スキル',
      cert: '資格',
      project: 'プロジェクト',
    },
  },
  en: {
    role: 'Full-stack Engineer · Tokyo',
    lead: 'An engineer who keeps learning by chasing new technologies. Currently studying Next.js, cloud and competitive programming.',
    talk: "Let's Talk",
    resume: 'Resume CSV',
    cardSub: 'Full-stack Engineer · Tokyo',
    latestCert: 'Latest certification',
    hello: "Hi, I'm\nHosokawa.",
    about:
      'I am curious about a wide range of fields: business systems, cloud, mobile, infrastructure, even accounting. By combining knowledge across them, I aim to be an engineer who delivers systems with a perspective and value no one else offers. My AWS and Google Cloud certifications back that breadth, and side projects like a k3s-powered race platform and an App Store app are where I turn ideas into working products.',
    hExp: 'EXPERIENCE',
    present: 'Present',
    practical: 'Hands-on',
    learning: 'Learning',
    credNote: 'Click a badge to verify it on Credly',
    verify: 'Verify on Credly',
    cTitle: 'Get in touch.',
    cLead: 'Feel free to reach out about articles or anything tech.',
    fName: 'Name',
    fEmail: 'Email',
    fSubject: 'Subject',
    fMsg: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    sent: 'Sent. Thank you!',
    sendError: 'Could not send. Please try again later.',
    footTag: 'An engineer who combines broad knowledge',
    csvSections: {
      experience: 'Experience',
      skill: 'Skill',
      cert: 'Certification',
      project: 'Project',
    },
  },
} as const

export type HomeCopy = (typeof HOME_COPY)[Lang]

/**
 * 職務経歴。期間・会社名は本人が決める値なので、未設定（null）なら表示しない
 * period は 'YYYY-MM'（end が null なら「現在」）
 */
export type ExperienceItem = {
  start: string | null
  end: string | null
  title: Record<Lang, string>
  org: Record<Lang, string> | null
  desc: Record<Lang, string>
  tags: string[]
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    start: null,
    end: null,
    title: { ja: '業務システムエンジニア', en: 'Business Systems Engineer' },
    org: null,
    desc: {
      ja: 'C#とOracleを用いた業務システムの開発・保守。SQLによるデータ操作やDB管理、Pythonでの業務ツール開発を担当。',
      en: 'Develop and maintain business systems with C# and Oracle; SQL data operations, database management and Python tooling.',
    },
    tags: ['C#', 'Oracle', 'Python', 'SQL'],
  },
]

/** 成果物カードの見た目と英語の文言（slug ごと）。ないものは既定の色と、記事の文言を使う */
export type ProjectStyle = {
  label: Record<Lang, string>
  meta: string
  bg: string
  fg: string
  title?: { en: string }
  desc?: { en: string }
}

export const PROJECT_STYLES: Record<string, ProjectStyle> = {
  'minecraft-race-platform': {
    label: { ja: 'k3s / RTA', en: 'k3s / RTA' },
    meta: 'Web',
    bg: '#e4dcff',
    fg: '#3b2f9e',
    title: { en: 'Minecraft Race Platform' },
    desc: {
      en: 'A race platform for Ender Dragon speedruns. Creating a match spins up a server on a home k3s cluster, torn down afterwards.',
    },
  },
  'yarikuri-kondate': {
    label: { ja: '献立', en: 'Meals' },
    meta: 'App Store',
    bg: '#fff0d6',
    fg: '#7a4a00',
    title: { en: 'Yarikuri Kondate' },
    desc: {
      en: 'Meal planning app with weekly menus, shopping lists, recipes and pantry tracking.',
    },
  },
  'tsumi-note': {
    label: { ja: 'FSRS', en: 'FSRS' },
    meta: 'Web / App',
    bg: '#f0eaff',
    fg: '#5b21b6',
    title: { en: 'Tsumi Note' },
    desc: {
      en: 'Study app with a Pomodoro timer, Markdown notes and spaced repetition (FSRS).',
    },
  },
  'css-notes': {
    label: { ja: 'CSS Notes', en: 'CSS Notes' },
    meta: 'Web',
    bg: '#e6ecfb',
    fg: '#1e3a8a',
    title: { en: 'CSS Learning Notes' },
    desc: {
      en: 'Personal CSS notes built with Next.js and MDX, with live component previews.',
    },
  },
}

/** 見た目が決まっていない成果物に順に使う色 */
export const PROJECT_FALLBACK_COLORS = [
  { bg: '#e4dcff', fg: '#3b2f9e' },
  { bg: '#fff0d6', fg: '#7a4a00' },
  { bg: '#f0eaff', fg: '#5b21b6' },
  { bg: '#e6ecfb', fg: '#1e3a8a' },
]
