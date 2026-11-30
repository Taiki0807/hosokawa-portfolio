import { Inter, JetBrains_Mono } from 'next/font/google'

// デザイン「Grid & Glow」の欧文と等幅（和文は layout の Noto Sans JP）
export const inter = Inter({ variable: '--font-inter', subsets: ['latin'] })
export const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  weight: ['400', '500'],
})

export const fontVariables = `${inter.variable} ${jetbrainsMono.variable}`
