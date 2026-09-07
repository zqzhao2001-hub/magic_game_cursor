import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'WorldCup 2026 Web3 - 颠球挑战赛',
  description: '2026年世界杯官方Web3游戏平台。参与颠球挑战，收集国旗NFT，赢取丰厚代币奖励。',
  keywords: ['WorldCup', '2026', 'Web3', 'NFT', 'Game', 'Blockchain'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.className} bg-dark-bg min-h-screen`}>
        <Providers>
          {/* 粒子背景 */}
          <div className="particles-bg" />
          
          {/* 导航栏 */}
          <Navbar />
          
          {/* 主内容区域 */}
          <main className="pt-20 min-h-screen">
            {children}
          </main>
          
          {/* 页脚 */}
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
