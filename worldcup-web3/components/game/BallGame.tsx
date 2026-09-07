'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/useGameStore'

interface GameProps {
  hasNFT: boolean
  onGameEnd: (score: number) => void
}

// 游戏配置
const GAME_CONFIG = {
  canvasWidth: 400,
  canvasHeight: 600,
  ballRadius: 25,
  gravity: 0.4,
  bounceForce: -12,
  maxVelocity: 15,
}

export default function BallGame({ hasNFT, onGameEnd }: GameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const gameStateRef = useRef({
    ballX: GAME_CONFIG.canvasWidth / 2,
    ballY: GAME_CONFIG.canvasHeight / 2,
    velocityY: 0,
    velocityX: 0,
    rotation: 0,
  })
  
  const [score, setScore] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [showInstructions, setShowInstructions] = useState(true)
  
  const { highScore, setHighScore, setCurrentScore } = useGameStore()

  // 绘制足球
  const drawBall = useCallback((ctx: CanvasRenderingContext2D, x: number, y: number, rotation: number, isGold: boolean) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rotation)
    
    // 球体渐变
    const gradient = ctx.createRadialGradient(-5, -5, 5, 0, 0, GAME_CONFIG.ballRadius)
    if (isGold) {
      gradient.addColorStop(0, '#FFD700')
      gradient.addColorStop(0.5, '#FFA500')
      gradient.addColorStop(1, '#B8860B')
    } else {
      gradient.addColorStop(0, '#ffffff')
      gradient.addColorStop(0.5, '#f0f0f0')
      gradient.addColorStop(1, '#d0d0d0')
    }
    
    // 画球
    ctx.beginPath()
    ctx.arc(0, 0, GAME_CONFIG.ballRadius, 0, Math.PI * 2)
    ctx.fillStyle = gradient
    ctx.fill()
    
    // 球的花纹（五边形图案）
    ctx.strokeStyle = isGold ? '#8B4513' : '#333'
    ctx.lineWidth = 2
    
    // 简化的足球花纹
    const pentagonRadius = GAME_CONFIG.ballRadius * 0.4
    for (let i = 0; i < 5; i++) {
      const angle = (i * 72 - 90) * Math.PI / 180
      const px = Math.cos(angle) * pentagonRadius
      const py = Math.sin(angle) * pentagonRadius
      
      ctx.beginPath()
      ctx.arc(px, py, 8, 0, Math.PI * 2)
      ctx.fillStyle = isGold ? '#8B4513' : '#333'
      ctx.fill()
    }
    
    // 发光效果（NFT加成）
    if (isGold) {
      ctx.beginPath()
      ctx.arc(0, 0, GAME_CONFIG.ballRadius + 5, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.5)'
      ctx.lineWidth = 3
      ctx.stroke()
    }
    
    ctx.restore()
  }, [])

  // 绘制球员
  const drawPlayer = useCallback((ctx: CanvasRenderingContext2D, x: number, isGold: boolean) => {
    const playerY = GAME_CONFIG.canvasHeight - 80
    
    // 身体
    ctx.fillStyle = isGold ? '#FFD700' : '#00D4FF'
    ctx.beginPath()
    ctx.ellipse(x, playerY, 25, 35, 0, 0, Math.PI * 2)
    ctx.fill()
    
    // 头
    ctx.fillStyle = '#FDB99B'
    ctx.beginPath()
    ctx.arc(x, playerY - 45, 18, 0, Math.PI * 2)
    ctx.fill()
    
    // 脚（颠球腿抬起）
    ctx.fillStyle = isGold ? '#B8860B' : '#0099CC'
    ctx.beginPath()
    ctx.ellipse(x + 15, playerY + 30, 15, 8, -0.3, 0, Math.PI * 2)
    ctx.fill()
    
    // 另一只脚
    ctx.beginPath()
    ctx.ellipse(x - 10, playerY + 40, 12, 6, 0.2, 0, Math.PI * 2)
    ctx.fill()
    
    // 手臂
    ctx.strokeStyle = '#FDB99B'
    ctx.lineWidth = 6
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(x - 20, playerY - 10)
    ctx.lineTo(x - 35, playerY + 10)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(x + 20, playerY - 10)
    ctx.lineTo(x + 35, playerY - 20)
    ctx.stroke()
    
    // 号码
    ctx.fillStyle = '#fff'
    ctx.font = 'bold 16px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('10', x, playerY + 5)
  }, [])

  // 绘制背景
  const drawBackground = useCallback((ctx: CanvasRenderingContext2D) => {
    // 渐变背景
    const gradient = ctx.createLinearGradient(0, 0, 0, GAME_CONFIG.canvasHeight)
    gradient.addColorStop(0, '#1a1a2e')
    gradient.addColorStop(0.5, '#16213e')
    gradient.addColorStop(1, '#0f0f1a')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, GAME_CONFIG.canvasWidth, GAME_CONFIG.canvasHeight)
    
    // 草地
    const grassGradient = ctx.createLinearGradient(0, GAME_CONFIG.canvasHeight - 100, 0, GAME_CONFIG.canvasHeight)
    grassGradient.addColorStop(0, '#1a3d1a')
    grassGradient.addColorStop(1, '#0d1f0d')
    ctx.fillStyle = grassGradient
    ctx.fillRect(0, GAME_CONFIG.canvasHeight - 100, GAME_CONFIG.canvasWidth, 100)
    
    // 草地纹理线
    ctx.strokeStyle = 'rgba(57, 255, 20, 0.1)'
    ctx.lineWidth = 1
    for (let i = 0; i < GAME_CONFIG.canvasWidth; i += 30) {
      ctx.beginPath()
      ctx.moveTo(i, GAME_CONFIG.canvasHeight - 100)
      ctx.lineTo(i, GAME_CONFIG.canvasHeight)
      ctx.stroke()
    }
    
    // 体育场灯光效果
    ctx.fillStyle = 'rgba(0, 212, 255, 0.03)'
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(GAME_CONFIG.canvasWidth / 2, 150)
    ctx.lineTo(GAME_CONFIG.canvasWidth, 0)
    ctx.fill()
  }, [])

  // 绘制分数
  const drawScore = useCallback((ctx: CanvasRenderingContext2D, currentScore: number) => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
    ctx.fillRect(10, 10, 100, 40)
    
    ctx.fillStyle = '#00D4FF'
    ctx.font = 'bold 14px Arial'
    ctx.fillText('SCORE', 20, 30)
    
    ctx.fillStyle = '#fff'
    ctx.font = 'bold 24px Arial'
    ctx.fillText(String(currentScore), 20, 45)
  }, [])

  // 游戏循环
  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || !isPlaying) return
    
    const state = gameStateRef.current
    
    // 更新物理
    state.velocityY += GAME_CONFIG.gravity
    state.velocityY = Math.min(state.velocityY, GAME_CONFIG.maxVelocity)
    state.ballY += state.velocityY
    state.ballX += state.velocityX
    state.rotation += state.velocityX * 0.05
    
    // 边界碰撞
    if (state.ballX < GAME_CONFIG.ballRadius) {
      state.ballX = GAME_CONFIG.ballRadius
      state.velocityX *= -0.8
    }
    if (state.ballX > GAME_CONFIG.canvasWidth - GAME_CONFIG.ballRadius) {
      state.ballX = GAME_CONFIG.canvasWidth - GAME_CONFIG.ballRadius
      state.velocityX *= -0.8
    }
    
    // 游戏结束检测
    if (state.ballY > GAME_CONFIG.canvasHeight - GAME_CONFIG.ballRadius - 50) {
      setIsPlaying(false)
      setGameOver(true)
      setCurrentScore(score)
      if (score > highScore) {
        setHighScore(score)
      }
      onGameEnd(score)
      return
    }
    
    // 清除并重绘
    drawBackground(ctx)
    drawPlayer(ctx, GAME_CONFIG.canvasWidth / 2, hasNFT)
    drawBall(ctx, state.ballX, state.ballY, state.rotation, hasNFT)
    drawScore(ctx, score)
    
    animationRef.current = requestAnimationFrame(gameLoop)
  }, [isPlaying, score, hasNFT, highScore, drawBackground, drawPlayer, drawBall, drawScore, setCurrentScore, setHighScore, onGameEnd])

  // 开始游戏
  const startGame = useCallback(() => {
    gameStateRef.current = {
      ballX: GAME_CONFIG.canvasWidth / 2,
      ballY: GAME_CONFIG.canvasHeight / 3,
      velocityY: 0,
      velocityX: 0,
      rotation: 0,
    }
    setScore(0)
    setIsPlaying(true)
    setGameOver(false)
    setShowInstructions(false)
  }, [])

  // 点击/触摸处理
  const handleInteraction = useCallback((clientX: number, canvasRect: DOMRect) => {
    if (!isPlaying) return
    
    const state = gameStateRef.current
    const clickX = clientX - canvasRect.left
    
    // 检测球是否在可颠范围内
    const distY = GAME_CONFIG.canvasHeight - 130 - state.ballY
    if (distY < 100 && distY > -30) {
      state.velocityY = GAME_CONFIG.bounceForce
      
      // 根据点击位置给横向速度
      const centerX = GAME_CONFIG.canvasWidth / 2
      state.velocityX = (clickX - centerX) * 0.03
      
      setScore(prev => prev + 1)
    }
  }, [isPlaying])

  // 键盘事件
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        if (!isPlaying && !gameOver) {
          startGame()
        } else if (isPlaying) {
          const canvas = canvasRef.current
          if (canvas) {
            const rect = canvas.getBoundingClientRect()
            handleInteraction(rect.left + rect.width / 2, rect)
          }
        } else if (gameOver) {
          startGame()
        }
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isPlaying, gameOver, startGame, handleInteraction])

  // 游戏循环启动
  useEffect(() => {
    if (isPlaying) {
      animationRef.current = requestAnimationFrame(gameLoop)
    }
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying, gameLoop])

  // 初始绘制
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    
    drawBackground(ctx)
    drawPlayer(ctx, GAME_CONFIG.canvasWidth / 2, hasNFT)
    drawBall(ctx, GAME_CONFIG.canvasWidth / 2, GAME_CONFIG.canvasHeight / 3, 0, hasNFT)
  }, [hasNFT, drawBackground, drawPlayer, drawBall])

  return (
    <div className="relative">
      {/* 游戏画布 */}
      <canvas
        ref={canvasRef}
        width={GAME_CONFIG.canvasWidth}
        height={GAME_CONFIG.canvasHeight}
        className="game-container cursor-pointer"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          if (!isPlaying && !gameOver) {
            startGame()
          } else {
            handleInteraction(e.clientX, rect)
          }
        }}
        onTouchStart={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          if (!isPlaying && !gameOver) {
            startGame()
          } else {
            handleInteraction(e.touches[0].clientX, rect)
          }
        }}
      />

      {/* 开始提示 */}
      <AnimatePresence>
        {showInstructions && !isPlaying && !gameOver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 rounded-2xl"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-6xl mb-6"
            >
              ⚽
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-2">颠球挑战</h3>
            <p className="text-gray-400 text-sm mb-6 text-center px-8">
              点击屏幕或按空格键颠球<br />保持足球不落地！
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startGame}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyber-blue to-cyber-green text-dark-bg font-bold"
            >
              开始挑战
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 游戏结束 */}
      <AnimatePresence>
        {gameOver && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 rounded-2xl"
          >
            <h3 className="text-3xl font-bold text-white mb-2">游戏结束</h3>
            <div className="text-6xl font-bold text-gradient my-4">{score}</div>
            <p className="text-gray-400 mb-2">本局得分</p>
            
            <div className="flex items-center space-x-2 mb-6">
              <span className="text-sm text-gray-500">最高记录:</span>
              <span className="text-lg font-bold text-cyber-gold">{Math.max(score, highScore)}</span>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startGame}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyber-blue to-cyber-purple text-white font-bold"
            >
              再来一局
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
