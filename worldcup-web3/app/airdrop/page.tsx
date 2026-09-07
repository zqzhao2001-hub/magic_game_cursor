'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAccount } from 'wagmi'
import { CONTRACTS } from '@/config/contracts'
import toast from 'react-hot-toast'

// 空投资格条件
const eligibilityConditions = [
  { id: 'nft', label: '持有 WC26 NFT', icon: '🎨', required: false },
  { id: 'game', label: '游戏分数达到50+', icon: '🎮', required: false },
  { id: 'social', label: '关注官方 Twitter', icon: '🐦', required: false },
  { id: 'early', label: '早期测试参与者', icon: '⭐', required: true },
]

export default function AirdropPage() {
  const { address, isConnected } = useAccount()
  const [isChecking, setIsChecking] = useState(false)
  const [isClaiming, setIsClaiming] = useState(false)
  const [eligibility, setEligibility] = useState<{
    eligible: boolean
    amount: string
    conditions: Record<string, boolean>
  } | null>(null)

  // 检查资格
  const checkEligibility = async () => {
    if (!isConnected) {
      toast.error('请先连接钱包')
      return
    }

    setIsChecking(true)
    
    try {
      // TODO: 实际项目中这里调用后端 API 或合约
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // 模拟资格检查结果
      const mockResult = {
        eligible: true,
        amount: '1000',
        conditions: {
          nft: true,
          game: true,
          social: false,
          early: true,
        },
      }
      
      setEligibility(mockResult)
      
      if (mockResult.eligible) {
        toast.success('恭喜！您符合空投资格')
      } else {
        toast.error('抱歉，您暂不符合空投资格')
      }
    } catch (error) {
      toast.error('检查失败，请重试')
    } finally {
      setIsChecking(false)
    }
  }

  // 领取空投
  const claimAirdrop = async () => {
    if (!eligibility?.eligible) return

    setIsClaiming(true)
    
    try {
      // TODO: 实际项目中这里调用空投合约的 claim 函数
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      toast.success(`成功领取 ${eligibility.amount} WC26`)
      setEligibility({ ...eligibility, eligible: false })
    } catch (error) {
      toast.error('领取失败，请重试')
    } finally {
      setIsClaiming(false)
    }
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">空投领取</h1>
          <p className="text-gray-400">奖励早期支持者和活跃玩家</p>
        </motion.div>

        {/* 空投信息卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-3xl p-8 mb-8"
        >
          {/* 空投概览 */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-cyber-gold/20 mb-4">
              <span className="text-4xl">🪂</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">WC26 代币空投</h2>
            <p className="text-gray-400 text-sm">
              总空投池: 10,000,000 WC26
            </p>
          </div>

          {/* 资格条件 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">资格条件</h3>
            <div className="space-y-3">
              {eligibilityConditions.map((condition) => (
                <div
                  key={condition.id}
                  className={`
                    flex items-center justify-between p-4 rounded-xl
                    ${eligibility
                      ? eligibility.conditions[condition.id]
                        ? 'bg-cyber-green/10 border border-cyber-green/30'
                        : 'bg-dark-bg border border-dark-border'
                      : 'bg-dark-bg border border-dark-border'
                    }
                  `}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{condition.icon}</span>
                    <div>
                      <span className="text-white">{condition.label}</span>
                      {condition.required && (
                        <span className="ml-2 text-xs text-cyber-gold">必需</span>
                      )}
                    </div>
                  </div>
                  
                  {eligibility && (
                    <span className={`
                      w-6 h-6 rounded-full flex items-center justify-center
                      ${eligibility.conditions[condition.id]
                        ? 'bg-cyber-green text-dark-bg'
                        : 'bg-dark-border text-gray-500'
                      }
                    `}>
                      {eligibility.conditions[condition.id] ? '✓' : '✗'}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 空投金额 */}
          {eligibility?.eligible && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center p-6 rounded-2xl bg-gradient-to-r from-cyber-gold/20 to-cyber-purple/20 border border-cyber-gold/30 mb-6"
            >
              <p className="text-gray-400 text-sm mb-2">可领取数量</p>
              <div className="text-4xl font-bold text-cyber-gold mb-1">
                {eligibility.amount} WC26
              </div>
              <p className="text-gray-500 text-xs">
                约 ${(parseFloat(eligibility.amount) * 0.2).toFixed(2)} USD
              </p>
            </motion.div>
          )}

          {/* 操作按钮 */}
          <div className="space-y-4">
            {!eligibility ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={checkEligibility}
                disabled={isChecking || !isConnected}
                className={`
                  w-full py-4 rounded-2xl font-bold text-lg transition-all
                  ${isChecking || !isConnected
                    ? 'bg-dark-border text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-white cyber-btn'
                  }
                `}
              >
                {isChecking ? (
                  <span className="flex items-center justify-center">
                    <div className="loading-spinner mr-2" />
                    检查中...
                  </span>
                ) : !isConnected ? (
                  '请先连接钱包'
                ) : (
                  '检查资格'
                )}
              </motion.button>
            ) : eligibility.eligible ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={claimAirdrop}
                disabled={isClaiming}
                className={`
                  w-full py-4 rounded-2xl font-bold text-lg transition-all
                  ${isClaiming
                    ? 'bg-dark-border text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyber-gold to-cyber-green text-dark-bg cyber-btn'
                  }
                `}
              >
                {isClaiming ? (
                  <span className="flex items-center justify-center">
                    <div className="loading-spinner mr-2" />
                    领取中...
                  </span>
                ) : (
                  '领取空投'
                )}
              </motion.button>
            ) : (
              <div className="text-center py-4">
                <p className="text-gray-400">您暂不符合空投资格</p>
                <p className="text-sm text-gray-500 mt-2">
                  继续参与游戏和社区活动以获得资格
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* 空投规则 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-bold text-white mb-4">空投规则</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-start space-x-2">
              <span className="text-cyber-blue mt-1">1.</span>
              <span>每个钱包地址仅可领取一次空投</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-cyber-blue mt-1">2.</span>
              <span>空投数量根据满足的条件数量计算</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-cyber-blue mt-1">3.</span>
              <span>NFT 持有者额外获得 20% 加成</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-cyber-blue mt-1">4.</span>
              <span>空投领取截止日期: 2026年6月11日</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-cyber-gold mt-1">*</span>
              <span className="text-cyber-gold">游戏排行榜前100名将获得额外空投奖励</span>
            </li>
          </ul>
        </motion.div>

        {/* 合约信息 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-center"
        >
          <p className="text-sm text-gray-500">
            空投合约: 
            <span className="ml-2 font-mono text-cyber-blue">
              {CONTRACTS.AIRDROP.address.slice(0, 10)}...{CONTRACTS.AIRDROP.address.slice(-8)}
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
