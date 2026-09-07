'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAccount } from 'wagmi'

// 模拟 NFT 数据
const mockNFTs = [
  { id: 1, name: '巴西队', country: 'Brazil', rarity: 'legendary', image: '🇧🇷', bonus: '+20%', owned: true },
  { id: 2, name: '阿根廷队', country: 'Argentina', rarity: 'legendary', image: '🇦🇷', bonus: '+20%', owned: true },
  { id: 3, name: '法国队', country: 'France', rarity: 'epic', image: '🇫🇷', bonus: '+15%', owned: false },
  { id: 4, name: '德国队', country: 'Germany', rarity: 'epic', image: '🇩🇪', bonus: '+15%', owned: true },
  { id: 5, name: '西班牙队', country: 'Spain', rarity: 'epic', image: '🇪🇸', bonus: '+15%', owned: false },
  { id: 6, name: '英格兰队', country: 'England', rarity: 'rare', image: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', bonus: '+10%', owned: false },
  { id: 7, name: '荷兰队', country: 'Netherlands', rarity: 'rare', image: '🇳🇱', bonus: '+10%', owned: true },
  { id: 8, name: '葡萄牙队', country: 'Portugal', rarity: 'rare', image: '🇵🇹', bonus: '+10%', owned: false },
  { id: 9, name: '比利时队', country: 'Belgium', rarity: 'rare', image: '🇧🇪', bonus: '+10%', owned: false },
  { id: 10, name: '意大利队', country: 'Italy', rarity: 'rare', image: '🇮🇹', bonus: '+10%', owned: false },
  { id: 11, name: '日本队', country: 'Japan', rarity: 'common', image: '🇯🇵', bonus: '+5%', owned: true },
  { id: 12, name: '韩国队', country: 'Korea', rarity: 'common', image: '🇰🇷', bonus: '+5%', owned: false },
  { id: 13, name: '美国队', country: 'USA', rarity: 'common', image: '🇺🇸', bonus: '+5%', owned: false },
  { id: 14, name: '墨西哥队', country: 'Mexico', rarity: 'common', image: '🇲🇽', bonus: '+5%', owned: false },
  { id: 15, name: '加拿大队', country: 'Canada', rarity: 'common', image: '🇨🇦', bonus: '+5%', owned: false },
  { id: 16, name: '沙特队', country: 'Saudi Arabia', rarity: 'common', image: '🇸🇦', bonus: '+5%', owned: false },
]

const rarityColors: Record<string, { bg: string; text: string; border: string }> = {
  legendary: { bg: 'bg-cyber-gold/20', text: 'text-cyber-gold', border: 'border-cyber-gold/50' },
  epic: { bg: 'bg-cyber-purple/20', text: 'text-cyber-purple', border: 'border-cyber-purple/50' },
  rare: { bg: 'bg-cyber-blue/20', text: 'text-cyber-blue', border: 'border-cyber-blue/50' },
  common: { bg: 'bg-gray-500/20', text: 'text-gray-400', border: 'border-gray-500/50' },
}

const rarityLabels: Record<string, string> = {
  legendary: '传奇',
  epic: '史诗',
  rare: '稀有',
  common: '普通',
}

export default function NFTPage() {
  const { isConnected } = useAccount()
  const [activeTab, setActiveTab] = useState<'all' | 'owned'>('all')
  const [selectedNFT, setSelectedNFT] = useState<typeof mockNFTs[0] | null>(null)
  const [filterRarity, setFilterRarity] = useState<string>('all')

  const filteredNFTs = mockNFTs.filter(nft => {
    if (activeTab === 'owned' && !nft.owned) return false
    if (filterRarity !== 'all' && nft.rarity !== filterRarity) return false
    return true
  })

  const ownedCount = mockNFTs.filter(n => n.owned).length

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">NFT 图鉴</h1>
          <p className="text-gray-400">收集32强国家队NFT，解锁专属游戏加成</p>
        </motion.div>

        {/* 统计信息 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-white">{mockNFTs.length}</div>
            <div className="text-sm text-gray-400">总数量</div>
          </div>
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-cyber-gold">{ownedCount}</div>
            <div className="text-sm text-gray-400">已收集</div>
          </div>
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-cyber-purple">
              {mockNFTs.filter(n => n.rarity === 'legendary').length}
            </div>
            <div className="text-sm text-gray-400">传奇</div>
          </div>
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-cyber-green">
              {((ownedCount / mockNFTs.length) * 100).toFixed(0)}%
            </div>
            <div className="text-sm text-gray-400">完成度</div>
          </div>
        </motion.div>

        {/* 标签页和筛选 */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          {/* 标签页 */}
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'all'
                  ? 'bg-cyber-blue/20 text-cyber-blue'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              全部 ({mockNFTs.length})
            </button>
            <button
              onClick={() => setActiveTab('owned')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'owned'
                  ? 'bg-cyber-gold/20 text-cyber-gold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              我的收藏 ({ownedCount})
            </button>
          </div>

          {/* 稀有度筛选 */}
          <div className="flex space-x-2">
            {['all', 'legendary', 'epic', 'rare', 'common'].map((rarity) => (
              <button
                key={rarity}
                onClick={() => setFilterRarity(rarity)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  filterRarity === rarity
                    ? rarity === 'all'
                      ? 'bg-white/10 text-white'
                      : `${rarityColors[rarity]?.bg} ${rarityColors[rarity]?.text}`
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {rarity === 'all' ? '全部' : rarityLabels[rarity]}
              </button>
            ))}
          </div>
        </div>

        {/* 未连接钱包提示 */}
        {!isConnected && activeTab === 'owned' && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">请连接钱包查看您的收藏</div>
          </div>
        )}

        {/* NFT 网格 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredNFTs.map((nft, index) => (
              <motion.div
                key={nft.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.03 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => setSelectedNFT(nft)}
                className={`
                  cursor-pointer rounded-2xl overflow-hidden
                  glass-card border-2 transition-all duration-300
                  ${nft.owned ? rarityColors[nft.rarity].border : 'border-dark-border opacity-60'}
                  ${nft.owned ? 'hover:shadow-cyber' : ''}
                `}
              >
                {/* NFT 图像区域 */}
                <div className={`
                  aspect-square flex items-center justify-center text-6xl
                  ${nft.owned ? rarityColors[nft.rarity].bg : 'bg-dark-bg'}
                `}>
                  <span className={nft.owned ? '' : 'grayscale opacity-50'}>
                    {nft.image}
                  </span>
                </div>

                {/* 信息区域 */}
                <div className="p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-medium text-sm truncate">
                      {nft.name}
                    </span>
                    {nft.owned && (
                      <span className="text-cyber-green text-xs">✓</span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className={`text-xs px-2 py-0.5 rounded ${rarityColors[nft.rarity].bg} ${rarityColors[nft.rarity].text}`}>
                      {rarityLabels[nft.rarity]}
                    </span>
                    <span className="text-xs text-gray-400">{nft.bonus}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* NFT 详情弹窗 */}
        <AnimatePresence>
          {selectedNFT && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
              onClick={() => setSelectedNFT(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="glass-card rounded-3xl p-6 max-w-md w-full"
                onClick={(e) => e.stopPropagation()}
              >
                {/* 关闭按钮 */}
                <button
                  onClick={() => setSelectedNFT(null)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* NFT 图像 */}
                <div className={`
                  aspect-square rounded-2xl flex items-center justify-center text-9xl mb-6
                  ${rarityColors[selectedNFT.rarity].bg}
                `}>
                  {selectedNFT.image}
                </div>

                {/* NFT 信息 */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{selectedNFT.name}</h3>
                    <p className="text-gray-400">{selectedNFT.country}</p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-lg ${rarityColors[selectedNFT.rarity].bg} ${rarityColors[selectedNFT.rarity].text}`}>
                      {rarityLabels[selectedNFT.rarity]}
                    </span>
                    {selectedNFT.owned && (
                      <span className="px-3 py-1 rounded-lg bg-cyber-green/20 text-cyber-green">
                        已拥有
                      </span>
                    )}
                  </div>

                  <div className="p-4 rounded-xl bg-dark-bg">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-400">游戏加成</span>
                      <span className="text-cyber-gold font-bold">{selectedNFT.bonus}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Token ID</span>
                      <span className="text-white">#{selectedNFT.id}</span>
                    </div>
                  </div>

                  {!selectedNFT.owned && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-cyber-blue to-cyber-purple text-white font-bold"
                    >
                      在 OpenSea 查看
                    </motion.button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
