import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface GameState {
  // 游戏状态
  currentScore: number
  highScore: number
  isPlaying: boolean
  hasNFT: boolean
  
  // 用户状态
  tokenBalance: string
  ethBalance: string
  
  // 排行榜
  leaderboard: LeaderboardEntry[]
  
  // Actions
  setCurrentScore: (score: number) => void
  setHighScore: (score: number) => void
  setIsPlaying: (playing: boolean) => void
  setHasNFT: (hasNFT: boolean) => void
  setTokenBalance: (balance: string) => void
  setEthBalance: (balance: string) => void
  setLeaderboard: (entries: LeaderboardEntry[]) => void
  resetGame: () => void
}

export interface LeaderboardEntry {
  rank: number
  address: string
  score: number
  hasNFT: boolean
}

// Mock 排行榜数据
const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, address: '0x1234...5678', score: 256, hasNFT: true },
  { rank: 2, address: '0xabcd...efgh', score: 198, hasNFT: true },
  { rank: 3, address: '0x9876...5432', score: 167, hasNFT: false },
  { rank: 4, address: '0xfedc...ba98', score: 145, hasNFT: true },
  { rank: 5, address: '0x1111...2222', score: 132, hasNFT: false },
  { rank: 6, address: '0x3333...4444', score: 128, hasNFT: false },
  { rank: 7, address: '0x5555...6666', score: 115, hasNFT: true },
  { rank: 8, address: '0x7777...8888', score: 102, hasNFT: false },
  { rank: 9, address: '0x9999...aaaa', score: 98, hasNFT: false },
  { rank: 10, address: '0xbbbb...cccc', score: 87, hasNFT: true },
]

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      // 初始状态
      currentScore: 0,
      highScore: 0,
      isPlaying: false,
      hasNFT: false,
      tokenBalance: '0',
      ethBalance: '0',
      leaderboard: mockLeaderboard,
      
      // Actions
      setCurrentScore: (score) => set({ currentScore: score }),
      setHighScore: (score) => set({ highScore: score }),
      setIsPlaying: (playing) => set({ isPlaying: playing }),
      setHasNFT: (hasNFT) => set({ hasNFT }),
      setTokenBalance: (balance) => set({ tokenBalance: balance }),
      setEthBalance: (balance) => set({ ethBalance: balance }),
      setLeaderboard: (entries) => set({ leaderboard: entries }),
      resetGame: () => set({ currentScore: 0, isPlaying: false }),
    }),
    {
      name: 'worldcup-game-storage',
      partialize: (state) => ({ highScore: state.highScore }),
    }
  )
)
