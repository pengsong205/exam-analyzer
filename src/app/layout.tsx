import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI 失分原因分析器',
  description: '智能分析考试失分原因，精准定位薄弱知识点',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
