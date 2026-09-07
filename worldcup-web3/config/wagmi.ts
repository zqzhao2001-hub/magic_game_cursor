'use client'

import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { sepolia, bscTestnet, mainnet } from 'wagmi/chains'

// RainbowKit + Wagmi 配置
export const config = getDefaultConfig({
  appName: 'WorldCup 2026 Web3',
  projectId: 'YOUR_WALLETCONNECT_PROJECT_ID', // 从 https://cloud.walletconnect.com 获取
  chains: [sepolia, bscTestnet, mainnet],
  ssr: true,
})

// 支持的链配置
export const SUPPORTED_CHAINS = {
  sepolia: {
    id: 11155111,
    name: 'Sepolia',
    explorer: 'https://sepolia.etherscan.io',
  },
  bscTestnet: {
    id: 97,
    name: 'BSC Testnet',
    explorer: 'https://testnet.bscscan.com',
  },
  mainnet: {
    id: 1,
    name: 'Ethereum',
    explorer: 'https://etherscan.io',
  },
} as const
