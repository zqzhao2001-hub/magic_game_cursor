'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAccount, useReadContract } from 'wagmi'
import BallGame from '@/components/game/BallGame'
import { useGameStore, LeaderboardEntry } from '@/store/useGameStore'
import { CONTRACTS, ERC721_ABI } from '@/config/contracts'
import toast from 'react-hot-toast'

export default function GamePage() {
  const { address, isConnected } = useAccount()
  const { highScore, leaderboard, setLeaderboard } = useGameStore()
  const [hasNFT, setHasNFT] = useState(false)
  const [lastScore, setLastScore] = useState(0)

  // 检查是否持有 NFT
  const { data: nftBalance } = useReadContract({
    address: CONTRACTS.NFT.address,
    abi: ERC721_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
  })

  useEffect(() => {
    if (nftBalance && BigInt(nftBalance.toString()) > 0n) {
      setHasNFT(true)
    } else {
      setHasNFT(false)
    }
  }, [nftBalance])

  // 游戏结束处理
  const handleGameEnd = async (score: number) => {
    setLastScore(score)
    
    if (score > 0) {
      toast.success(`本局得分: ${score}`)
    }
    
    // 模拟提交分数到后端
    if (isConnected && score > 0) {
      // TODO: 实际项目中这里调用后端 API
      console.log('提交分数:', { address, score })
      
      // 模拟更新排行榜
      if (score > 50) {
        const newEntry: LeaderboardEntry = {
          rank: 0,
          address: address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '',
          score,
          hasNFT,
        }
        
        const updated = [...leaderboard, newEntry]
          .sort((a, b) => b.score - a.score)
          .slice(0, 10)
          .map((entry, index) => ({ ...entry, rank: index + 1 }))
        
        setLeaderboard(updated)
      }
    }
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            颠球挑战赛
          </h1>
          <p className="text-gray-400">
            保持足球不落地，创造最高纪录！
          </p>
        </motion.div>

        {/* NFT 持有者提示 */}
        {hasNFT && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto mb-6"
          >
            <div className="glass-card rounded-xl p-4 border-cyber-gold/50 bg-cyber-gold/10">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-cyber-gold/20 flex items-center justify-center">
                  <span className="text-xl">👑</span>
                </div>
                <div>
                  <p className="text-cyber-gold font-semibold">尊贵的 NFT 持有者</p>
                  <p className="text-xs text-cyber-gold/70">
                    您享有黄金皮肤和每日额外挑战机会
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 游戏区域 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 flex flex-col items-center"
          >
            {/* 钱包未连接提示 */}
            {!isConnected && (
              <div className="mb-4 px-4 py-2 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 text-sm">
                连接钱包以保存分数并参与排行榜
              </div>
            )}

            {/* 游戏组件 */}
            <BallGame hasNFT={hasNFT} onGameEnd={handleGameEnd} />

            {/* 操作说明 */}
            <div className="mt-6 text-center">
              <p className="text-gray-500 text-sm">
                点击游戏区域或按 <kbd className="px-2 py-1 bg-dark-card rounded text-cyber-blue">空格键</kbd> 颠球
              </p>
            </div>

            {/* 分数显示 */}
            <div className="mt-6 flex items-center space-x-8">
              <div className="text-center">
                <p className="text-gray-500 text-sm">本局得分</p>
                <p className="text-3xl font-bold text-white">{lastScore}</p>
              </div>
              <div className="w-px h-12 bg-dark-border" />
              <div className="text-center">
                <p className="text-gray-500 text-sm">最高记录</p>
                <p className="text-3xl font-bold text-cyber-gold">{highScore}</p>
              </div>
            </div>
          </motion.div>

          {/* 排行榜 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                <span className="mr-2">🏆</span>
                全球排行榜
              </h2>

              <div className="space-y-3">
                {leaderboard.map((entry, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`
                      flex items-center justify-between p-3 rounded-lg
                      ${index < 3 ? 'bg-gradient-to-r from-cyber-gold/10 to-transparent border border-cyber-gold/20' : 'bg-dark-card'}
                    `}
                  >
                    <div className="flex items-center space-x-3">
                      {/* 排名 */}
                      <div className={`
                        w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                        ${index === 0 ? 'bg-cyber-gold text-dark-bg' : ''}
                        ${index === 1 ? 'bg-gray-400 text-dark-bg' : ''}
                        ${index === 2 ? 'bg-amber-700 text-white' : ''}
                        ${index > 2 ? 'bg-dark-border text-gray-400' : ''}
                      `}>
                        {entry.rank}
                      </div>
                      
                      {/* 地址 */}
                      <div>
                        <div className="flex items-center space-x-1">
                          <span className="text-sm text-white font-medium">
                            {entry.address}
                          </span>
                          {entry.hasNFT && (
                            <span className="text-xs">👑</span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* 分数 */}
                    <div className="text-right">
                      <span className={`
                        font-bold
                        ${index < 3 ? 'text-cyber-gold' : 'text-white'}
                      `}>
                        {entry.score}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* 查看更多 */}
              <button className="w-full mt-4 py-3 rounded-lg bg-dark-card border border-dark-border text-gray-400 text-sm hover:text-white hover:border-cyber-blue/50 transition-colors">
                查看完整排行榜
              </button>
            </div>

            {/* 游戏规则 */}
            <div className="glass-card rounded-2xl p-6 mt-6">
              <h3 className="text-lg font-bold text-white mb-3">游戏规则</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-start space-x-2">
                  <span className="text-cyber-blue mt-1">•</span>
                  <span>点击或按空格颠球，保持足球不落地</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-cyber-blue mt-1">•</span>
                  <span>每成功颠一次球得1分</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-cyber-blue mt-1">•</span>
                  <span>NFT持有者享有黄金皮肤特效</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-cyber-gold mt-1">•</span>
                  <span className="text-cyber-gold">每日排行榜前100名瓜分奖池</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
