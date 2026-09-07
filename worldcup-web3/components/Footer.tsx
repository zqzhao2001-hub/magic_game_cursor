'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const socialLinks = [
  { name: 'Twitter', href: '#', icon: 'X' },
  { name: 'Discord', href: '#', icon: 'DC' },
  { name: 'Telegram', href: '#', icon: 'TG' },
  { name: 'GitHub', href: '#', icon: 'GH' },
]

const footerLinks = [
  {
    title: '产品',
    links: [
      { name: '颠球挑战', href: '/game' },
      { name: '代币兑换', href: '/swap' },
      { name: 'NFT 图鉴', href: '/nft' },
      { name: '空投领取', href: '/airdrop' },
    ],
  },
  {
    title: '资源',
    links: [
      { name: '文档', href: '#' },
      { name: '白皮书', href: '#' },
      { name: '合约审计', href: '#' },
      { name: 'FAQ', href: '#' },
    ],
  },
  {
    title: '社区',
    links: [
      { name: 'Twitter', href: '#' },
      { name: 'Discord', href: '#' },
      { name: 'Telegram', href: '#' },
      { name: 'Medium', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-dark-border bg-dark-bg/80">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyber-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyber-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Logo & Description */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-gradient">WC26</span>
              <span className="text-xs px-2 py-1 bg-cyber-gold/20 text-cyber-gold rounded-full">
                WEB3
              </span>
            </Link>
            <p className="mt-4 text-sm text-gray-400 max-w-xs">
              2026年世界杯官方Web3游戏平台。参与颠球挑战，收集国旗NFT，赢取丰厚代币奖励。
            </p>
            
            {/* Social Links */}
            <div className="flex items-center space-x-3 mt-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg bg-dark-card border border-dark-border flex items-center justify-center text-gray-400 hover:text-cyber-blue hover:border-cyber-blue/50 transition-colors"
                >
                  <span className="text-xs font-bold">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold text-white mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-cyber-blue transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm text-gray-500">
            2024-2026 WorldCup Web3. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <Link href="#" className="text-xs text-gray-500 hover:text-gray-400">
              隐私政策
            </Link>
            <Link href="#" className="text-xs text-gray-500 hover:text-gray-400">
              服务条款
            </Link>
            <div className="flex items-center space-x-1 text-xs text-gray-500">
              <span>Powered by</span>
              <span className="text-cyber-blue">Ethereum</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
