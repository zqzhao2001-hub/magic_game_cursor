'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount, useBalance } from 'wagmi'
import { motion } from 'framer-motion'
import { CONTRACTS, ERC20_ABI } from '@/config/contracts'
import { useReadContract } from 'wagmi'
import { formatUnits } from 'viem'

const navLinks = [
  { href: '/', label: '首页', icon: 'HOME' },
  { href: '/game', label: '挑战赛', icon: 'GAME', highlight: true },
  { href: '/swap', label: '兑换', icon: 'SWAP' },
  { href: '/nft', label: 'NFT图鉴', icon: 'NFT' },
  { href: '/airdrop', label: '空投', icon: 'DROP' },
]

export default function Navbar() {
  const pathname = usePathname()
  const { address, isConnected } = useAccount()
  
  // 获取 ETH 余额
  const { data: ethBalance } = useBalance({
    address: address,
  })
  
  // 获取项目代币余额
  const { data: tokenBalance } = useReadContract({
    address: CONTRACTS.TOKEN.address,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
  })

  const formatBalance = (balance: bigint | undefined, decimals: number) => {
    if (!balance) return '0.00'
    const formatted = formatUnits(balance, decimals)
    return parseFloat(formatted).toFixed(2)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-cyber-blue/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center"
            >
              <span className="text-2xl font-bold text-gradient">WC26</span>
              <span className="ml-2 text-xs px-2 py-1 bg-cyber-gold/20 text-cyber-gold rounded-full">
                WEB3
              </span>
            </motion.div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link key={link.href} href={link.href}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`
                      px-4 py-2 rounded-lg text-sm font-medium transition-all
                      ${isActive 
                        ? 'bg-cyber-blue/20 text-cyber-blue shadow-cyber' 
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }
                      ${link.highlight 
                        ? 'border border-cyber-green/50 text-cyber-green animate-pulse-glow' 
                        : ''
                      }
                    `}
                  >
                    <span className="mr-1 text-xs opacity-60">{link.icon}</span>
                    {link.label}
                  </motion.div>
                </Link>
              )
            })}
          </div>

          {/* Wallet Section */}
          <div className="flex items-center space-x-4">
            {/* Token Balances */}
            {isConnected && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="hidden lg:flex items-center space-x-3"
              >
                {/* ETH Balance */}
                <div className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-dark-card border border-dark-border">
                  <span className="text-xs text-gray-400">ETH</span>
                  <span className="text-sm font-medium text-white">
                    {ethBalance ? parseFloat(formatUnits(ethBalance.value, 18)).toFixed(4) : '0.00'}
                  </span>
                </div>
                
                {/* Token Balance */}
                <div className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-dark-card border border-cyber-gold/30">
                  <span className="text-xs text-cyber-gold">{CONTRACTS.TOKEN.symbol}</span>
                  <span className="text-sm font-medium text-cyber-gold">
                    {formatBalance(tokenBalance as bigint, CONTRACTS.TOKEN.decimals)}
                  </span>
                </div>
              </motion.div>
            )}

            {/* Connect Button */}
            <ConnectButton.Custom>
              {({
                account,
                chain,
                openAccountModal,
                openChainModal,
                openConnectModal,
                mounted,
              }) => {
                const ready = mounted
                const connected = ready && account && chain

                return (
                  <div
                    {...(!ready && {
                      'aria-hidden': true,
                      style: {
                        opacity: 0,
                        pointerEvents: 'none',
                        userSelect: 'none',
                      },
                    })}
                  >
                    {(() => {
                      if (!connected) {
                        return (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={openConnectModal}
                            className="cyber-btn px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyber-blue to-cyber-purple text-white font-semibold text-sm"
                          >
                            连接钱包
                          </motion.button>
                        )
                      }

                      if (chain.unsupported) {
                        return (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            onClick={openChainModal}
                            className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 border border-red-500/50"
                          >
                            切换网络
                          </motion.button>
                        )
                      }

                      return (
                        <div className="flex items-center space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            onClick={openChainModal}
                            className="hidden sm:flex items-center px-3 py-2 rounded-lg bg-dark-card border border-dark-border text-sm"
                          >
                            {chain.hasIcon && (
                              <div
                                className="w-4 h-4 mr-2 rounded-full overflow-hidden"
                                style={{ background: chain.iconBackground }}
                              >
                                {chain.iconUrl && (
                                  <img
                                    alt={chain.name ?? 'Chain icon'}
                                    src={chain.iconUrl}
                                    className="w-4 h-4"
                                  />
                                )}
                              </div>
                            )}
                            {chain.name}
                          </motion.button>

                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            onClick={openAccountModal}
                            className="flex items-center px-4 py-2 rounded-lg bg-dark-card border border-cyber-blue/30 text-sm"
                          >
                            <div className="w-2 h-2 rounded-full bg-cyber-green mr-2 animate-pulse" />
                            {account.displayName}
                          </motion.button>
                        </div>
                      )
                    })()}
                  </div>
                )
              }}
            </ConnectButton.Custom>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-dark-border">
        <div className="flex overflow-x-auto py-2 px-4 space-x-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link key={link.href} href={link.href}>
                <div
                  className={`
                    px-3 py-1.5 rounded-lg text-xs whitespace-nowrap
                    ${isActive 
                      ? 'bg-cyber-blue/20 text-cyber-blue' 
                      : 'text-gray-400'
                    }
                    ${link.highlight ? 'border border-cyber-green/50 text-cyber-green' : ''}
                  `}
                >
                  {link.label}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </motion.nav>
  )
}
