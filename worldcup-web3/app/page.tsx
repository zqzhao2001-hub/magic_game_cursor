'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useEffect, useState } from 'react'

// 倒计时计算（2026年6月11日世界杯开幕）
const worldCupDate = new Date('2026-06-11T00:00:00').getTime()

// 模拟数据
const statsData = [
  { label: '参与玩家', value: 128456, suffix: '+' },
  { label: '累计奖励', value: 2580000, suffix: ' WC26' },
  { label: 'NFT 铸造', value: 45678, suffix: '' },
]

const ecosystemCards = [
  {
    title: '参与游戏赢奖励',
    description: '颠球挑战赛，每日排行榜前100名瓜分奖池，NFT持有者享专属加成',
    icon: '⚽',
    color: 'cyber-blue',
    href: '/game',
  },
  {
    title: '收集国旗 NFT',
    description: '32强国家队专属NFT，稀有度决定游戏加成和空投份额',
    icon: '🏆',
    color: 'cyber-gold',
    href: '/nft',
  },
  {
    title: '兑换代币',
    description: '使用ETH或USDT兑换WC26代币，参与生态治理和收益分红',
    icon: '💎',
    color: 'cyber-green',
    href: '/swap',
  },
]

export default function HomePage() {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [animatedStats, setAnimatedStats] = useState(statsData.map(() => 0))

  // 倒计时
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = worldCupDate - now
      
      setCountdown({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // 数字滚动动画
  useEffect(() => {
    statsData.forEach((stat, index) => {
      const duration = 2000
      const steps = 60
      const increment = stat.value / steps
      let current = 0
      
      const timer = setInterval(() => {
        current += increment
        if (current >= stat.value) {
          current = stat.value
          clearInterval(timer)
        }
        setAnimatedStats(prev => {
          const newStats = [...prev]
          newStats[index] = Math.floor(current)
          return newStats
        })
      }, duration / steps)
    })
  }, [])

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* 背景动效 */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cyber-blue/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-purple/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-green/10 rounded-full blur-[150px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          {/* 标题 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-cyber-gold bg-cyber-gold/10 border border-cyber-gold/30 rounded-full">
              2026 FIFA WORLD CUP WEB3 EDITION
            </span>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-white">颠球挑战</span>
              <br />
              <span className="text-gradient">链上竞技</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              全球首款Web3世界杯主题游戏。颠球赢奖励，收集国旗NFT，
              <br className="hidden md:block" />
              与百万玩家共同迎接2026足球盛宴
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link href="/game">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cyber-btn px-8 py-4 rounded-xl bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink text-white font-bold text-lg shadow-cyber"
              >
                开始颠球挑战
              </motion.button>
            </Link>
            
            <Link href="/swap">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cyber-btn px-8 py-4 rounded-xl bg-dark-card border border-cyber-gold/50 text-cyber-gold font-bold text-lg hover:bg-cyber-gold/10"
              >
                获取代币
              </motion.button>
            </Link>
          </motion.div>

          {/* 倒计时 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="inline-block"
          >
            <p className="text-sm text-gray-500 mb-3">距离2026世界杯开幕</p>
            <div className="flex items-center justify-center gap-3">
              {[
                { value: countdown.days, label: '天' },
                { value: countdown.hours, label: '时' },
                { value: countdown.minutes, label: '分' },
                { value: countdown.seconds, label: '秒' },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-dark-card border border-dark-border flex items-center justify-center">
                    <span className="text-2xl md:text-3xl font-bold text-white">
                      {String(item.value).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 mt-1">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 滚动提示 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-gray-600 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-3 bg-cyber-blue rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-dark-border bg-dark-card/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {statsData.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                  {animatedStats[index].toLocaleString()}{stat.suffix}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              生态系统
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              完整的Web3游戏生态，从游戏到NFT到代币，形成完美闭环
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ecosystemCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
              >
                <Link href={card.href}>
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    className={`
                      glass-card rounded-2xl p-8 h-full cursor-pointer
                      hover:border-${card.color}/50 transition-all duration-300
                    `}
                  >
                    <div className={`
                      w-16 h-16 rounded-xl bg-${card.color}/10 
                      flex items-center justify-center text-3xl mb-6
                    `}>
                      {card.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {card.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {card.description}
                    </p>
                    <div className={`mt-6 text-sm font-medium text-${card.color} flex items-center`}>
                      了解更多
                      <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-dark-card/30">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              如何参与
            </h2>
            <p className="text-gray-400">
              三步开启你的Web3世界杯之旅
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: '连接钱包', desc: '使用MetaMask或其他Web3钱包连接到平台' },
              { step: '02', title: '获取代币', desc: '通过兑换或空投获取WC26代币' },
              { step: '03', title: '开始游戏', desc: '参与颠球挑战，赢取奖励登上排行榜' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="text-7xl font-bold text-dark-border absolute -top-4 -left-2">
                  {item.step}
                </div>
                <div className="relative z-10 pt-8 pl-4">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 neon-border"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              准备好了吗?
            </h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              立即加入全球最火爆的Web3世界杯游戏，与百万玩家一起颠球竞技
            </p>
            <Link href="/game">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cyber-btn px-10 py-4 rounded-xl bg-gradient-to-r from-cyber-green to-cyber-blue text-dark-bg font-bold text-lg"
              >
                立即开始挑战
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
