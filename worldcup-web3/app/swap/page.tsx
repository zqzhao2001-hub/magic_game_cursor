'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAccount, useBalance } from 'wagmi'
import { formatUnits, parseUnits } from 'viem'
import { CONTRACTS } from '@/config/contracts'
import toast from 'react-hot-toast'

const tokens = [
  { symbol: 'ETH', name: 'Ethereum', icon: 'Ξ', decimals: 18, color: 'text-blue-400' },
  { symbol: 'USDT', name: 'Tether USD', icon: '$', decimals: 6, color: 'text-green-400' },
  { symbol: CONTRACTS.TOKEN.symbol, name: CONTRACTS.TOKEN.name, icon: '⚽', decimals: 18, color: 'text-cyber-gold' },
]

export default function SwapPage() {
  const { address, isConnected } = useAccount()
  const [fromToken, setFromToken] = useState(tokens[0])
  const [toToken, setToToken] = useState(tokens[2])
  const [fromAmount, setFromAmount] = useState('')
  const [toAmount, setToAmount] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showFromList, setShowFromList] = useState(false)
  const [showToList, setShowToList] = useState(false)

  // 获取 ETH 余额
  const { data: ethBalance } = useBalance({ address })

  // 模拟汇率计算
  const calculateExchange = (amount: string, direction: 'from' | 'to') => {
    if (!amount || isNaN(parseFloat(amount))) {
      direction === 'from' ? setToAmount('') : setFromAmount('')
      return
    }

    // 模拟汇率: 1 ETH = 10000 WC26, 1 USDT = 5 WC26
    const rates: Record<string, Record<string, number>> = {
      'ETH': { 'WC26': 10000, 'USDT': 2500 },
      'USDT': { 'WC26': 5, 'ETH': 0.0004 },
      'WC26': { 'ETH': 0.0001, 'USDT': 0.2 },
    }

    const rate = rates[fromToken.symbol]?.[toToken.symbol] || 1
    
    if (direction === 'from') {
      setToAmount((parseFloat(amount) * rate).toFixed(4))
    } else {
      setFromAmount((parseFloat(amount) / rate).toFixed(4))
    }
  }

  // 切换代币
  const switchTokens = () => {
    const tempToken = fromToken
    const tempAmount = fromAmount
    setFromToken(toToken)
    setToToken(tempToken)
    setFromAmount(toAmount)
    setToAmount(tempAmount)
  }

  // 执行兑换
  const handleSwap = async () => {
    if (!isConnected) {
      toast.error('请先连接钱包')
      return
    }

    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      toast.error('请输入有效金额')
      return
    }

    setIsLoading(true)
    
    try {
      // TODO: 实际项目中这里调用 DEX 路由合约
      // 模拟交易延迟
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      toast.success(`成功兑换 ${toAmount} ${toToken.symbol}`)
      setFromAmount('')
      setToAmount('')
    } catch (error) {
      toast.error('兑换失败，请重试')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-lg mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">代币兑换</h1>
          <p className="text-gray-400">使用 ETH 或 USDT 兑换 WC26 代币</p>
        </motion.div>

        {/* 兑换卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-3xl p-6"
        >
          {/* From Token */}
          <div className="mb-2">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>支付</span>
              {isConnected && fromToken.symbol === 'ETH' && ethBalance && (
                <span>余额: {parseFloat(formatUnits(ethBalance.value, 18)).toFixed(4)}</span>
              )}
            </div>
            
            <div className="bg-dark-bg rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <input
                  type="number"
                  value={fromAmount}
                  onChange={(e) => {
                    setFromAmount(e.target.value)
                    calculateExchange(e.target.value, 'from')
                  }}
                  placeholder="0.0"
                  className="bg-transparent text-3xl font-medium text-white outline-none w-full"
                />
                
                <div className="relative">
                  <button
                    onClick={() => setShowFromList(!showFromList)}
                    className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-dark-card border border-dark-border hover:border-cyber-blue/50 transition-colors"
                  >
                    <span className={`text-xl ${fromToken.color}`}>{fromToken.icon}</span>
                    <span className="font-medium text-white">{fromToken.symbol}</span>
                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {showFromList && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-dark-card border border-dark-border rounded-xl overflow-hidden z-10">
                      {tokens.filter(t => t.symbol !== toToken.symbol).map((token) => (
                        <button
                          key={token.symbol}
                          onClick={() => {
                            setFromToken(token)
                            setShowFromList(false)
                            calculateExchange(fromAmount, 'from')
                          }}
                          className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-dark-border transition-colors"
                        >
                          <span className={`text-xl ${token.color}`}>{token.icon}</span>
                          <div className="text-left">
                            <div className="text-white font-medium">{token.symbol}</div>
                            <div className="text-xs text-gray-500">{token.name}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Switch Button */}
          <div className="flex justify-center -my-2 relative z-10">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              onClick={switchTokens}
              className="w-10 h-10 rounded-xl bg-dark-card border border-dark-border flex items-center justify-center text-gray-400 hover:text-cyber-blue hover:border-cyber-blue/50 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </motion.button>
          </div>

          {/* To Token */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>获得</span>
            </div>
            
            <div className="bg-dark-bg rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <input
                  type="number"
                  value={toAmount}
                  onChange={(e) => {
                    setToAmount(e.target.value)
                    calculateExchange(e.target.value, 'to')
                  }}
                  placeholder="0.0"
                  className="bg-transparent text-3xl font-medium text-white outline-none w-full"
                />
                
                <div className="relative">
                  <button
                    onClick={() => setShowToList(!showToList)}
                    className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-dark-card border border-dark-border hover:border-cyber-blue/50 transition-colors"
                  >
                    <span className={`text-xl ${toToken.color}`}>{toToken.icon}</span>
                    <span className="font-medium text-white">{toToken.symbol}</span>
                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {showToList && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-dark-card border border-dark-border rounded-xl overflow-hidden z-10">
                      {tokens.filter(t => t.symbol !== fromToken.symbol).map((token) => (
                        <button
                          key={token.symbol}
                          onClick={() => {
                            setToToken(token)
                            setShowToList(false)
                            calculateExchange(fromAmount, 'from')
                          }}
                          className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-dark-border transition-colors"
                        >
                          <span className={`text-xl ${token.color}`}>{token.icon}</span>
                          <div className="text-left">
                            <div className="text-white font-medium">{token.symbol}</div>
                            <div className="text-xs text-gray-500">{token.name}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 汇率信息 */}
          {fromAmount && toAmount && (
            <div className="mb-6 p-4 rounded-xl bg-dark-bg">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">汇率</span>
                <span className="text-white">
                  1 {fromToken.symbol} = {(parseFloat(toAmount) / parseFloat(fromAmount)).toFixed(4)} {toToken.symbol}
                </span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-gray-400">滑点容差</span>
                <span className="text-white">0.5%</span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-gray-400">预计 Gas</span>
                <span className="text-white">~0.005 ETH</span>
              </div>
            </div>
          )}

          {/* Swap Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSwap}
            disabled={isLoading || !fromAmount}
            className={`
              w-full py-4 rounded-2xl font-bold text-lg transition-all
              ${isLoading || !fromAmount
                ? 'bg-dark-border text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-white cyber-btn'
              }
            `}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <div className="loading-spinner mr-2" />
                交易处理中...
              </span>
            ) : !isConnected ? (
              '请先连接钱包'
            ) : !fromAmount ? (
              '输入金额'
            ) : (
              '兑换'
            )}
          </motion.button>
        </motion.div>

        {/* 信息卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-bold text-white mb-4">WC26 代币信息</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">合约地址</span>
              <span className="text-cyber-blue text-sm font-mono">
                {CONTRACTS.TOKEN.address.slice(0, 10)}...
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">总供应量</span>
              <span className="text-white">1,000,000,000 WC26</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">流通量</span>
              <span className="text-white">250,000,000 WC26</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
