'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Zap, Target, RefreshCw } from 'lucide-react'

const InteractiveElement = () => {
  const [gameState, setGameState] = useState<'waiting' | 'playing' | 'result'>('waiting')
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [targetPosition, setTargetPosition] = useState({ x: 50, y: 50 })
  const [showResult, setShowResult] = useState(false)
  const [petPosition, setPetPosition] = useState({ x: 20, y: 60 })

  const startGame = () => {
    setGameState('playing')
    setScore(0)
    setTimeLeft(10)
    setShowResult(false)
    setPetPosition({ x: 20, y: 60 })
  }

  const resetGame = () => {
    setGameState('waiting')
    setScore(0)
    setTimeLeft(0)
    setShowResult(false)
    setPetPosition({ x: 20, y: 60 })
  }

  const hitTarget = () => {
    if (gameState === 'playing') {
      setScore(score + 1)
      setTargetPosition({
        x: Math.random() * 80 + 10,
        y: Math.random() * 60 + 20
      })
      
      // Move pet towards target
      setPetPosition({
        x: targetPosition.x + Math.random() * 10 - 5,
        y: targetPosition.y + Math.random() * 10 - 5
      })
    }
  }

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('result')
      setShowResult(true)
    }
    return () => clearTimeout(timer)
  }, [gameState, timeLeft])

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              A Machine Learning Challenge
            </h2>
            <p className="text-lg text-white max-w-2xl mx-auto">
              An interactive demonstration of pattern recognition and quick decision making. 
              Test your reflexes and see how well you can adapt to changing patterns!
            </p>
          </div>

          <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl">
            <div className="space-y-6">
              {/* Game Description */}
              <div className="text-center space-y-2">
                <p className="text-white">
                  {gameState === 'waiting' && "Click the targets as they appear. You have 10 seconds to score as many points as possible!"}
                  {gameState === 'playing' && `Time: ${timeLeft}s | Score: ${score}`}
                  {gameState === 'result' && `Game Over! Final Score: ${score}`}
                </p>
              </div>

              {/* Game Area */}
              <div className="relative h-64 bg-gray-700 rounded-lg overflow-hidden">
                {/* Pet */}
                <AnimatePresence>
                  <motion.div
                    key={petPosition.x + petPosition.y}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute w-8 h-8 text-2xl"
                    style={{
                      left: `${petPosition.x}%`,
                      top: `${petPosition.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    🐾
                  </motion.div>
                </AnimatePresence>

                {/* Target */}
                {gameState === 'playing' && (
                  <motion.button
                    onClick={hitTarget}
                    className="absolute w-12 h-12 bg-gray-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-gray-500"
                    style={{
                      left: `${targetPosition.x}%`,
                      top: `${targetPosition.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Target className="w-6 h-6 text-white mx-auto" />
                  </motion.button>
                )}

                {/* Result Animation */}
                <AnimatePresence>
                  {showResult && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="text-center space-y-4">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                          className="text-6xl"
                        >
                          {score >= 15 ? '🏆' : score >= 10 ? '🥈' : score >= 5 ? '🥉' : '🎯'}
                        </motion.div>
                        <div className="text-2xl font-bold text-white">
                          {score >= 15 ? 'Excellent!' : score >= 10 ? 'Great Job!' : score >= 5 ? 'Good!' : 'Keep Trying!'}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="flex justify-center space-x-4">
                {gameState === 'waiting' && (
                  <motion.button
                    onClick={startGame}
                    className="flex items-center space-x-2 px-6 py-3 bg-gray-800 text-white font-semibold rounded-full hover:bg-gray-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Zap size={20} />
                    <span>Begin Challenge</span>
                  </motion.button>
                )}

                {gameState === 'result' && (
                  <motion.button
                    onClick={resetGame}
                    className="flex items-center space-x-2 px-6 py-3 bg-gray-800 text-white font-semibold rounded-full hover:bg-gray-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <RefreshCw size={20} />
                    <span>Try Again</span>
                  </motion.button>
                )}
              </div>

              {/* ML Connection */}
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                  <Brain size={16} />
                  <span className="text-white">This demonstrates pattern recognition and adaptive learning - core concepts in machine learning!</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default InteractiveElement
