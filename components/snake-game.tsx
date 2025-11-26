"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import GameBoard from "./game/game-board"
import GameHeader from "./game/game-header"
import GameControls from "./game/game-controls"
import GameOverOverlay from "./game/game-over-overlay"
import StartScreen from "./game/start-screen"
import ParticleSystem from "./game/particle-system"

const BOARD_SIZE = 20
const INITIAL_SPEED = 150
const INITIAL_SNAKE = [
  [10, 10],
  [10, 11],
  [10, 12],
]
const INITIAL_DIRECTION = "LEFT"

const FOOD_ITEMS = [
  { emoji: "🍎", name: "apple" },
  { emoji: "🍊", name: "orange" },
  { emoji: "🍇", name: "grapes" },
  { emoji: "🍓", name: "strawberry" },
  { emoji: "🍒", name: "cherry" },
  { emoji: "🥝", name: "kiwi" },
  { emoji: "🍑", name: "peach" },
  { emoji: "🍋", name: "lemon" },
  { emoji: "🍌", name: "banana" },
  { emoji: "🍉", name: "watermelon" },
  { emoji: "🥕", name: "carrot" },
  { emoji: "🐭", name: "mouse", points: 50 },
  { emoji: "🐸", name: "frog", points: 30 },
  { emoji: "🦗", name: "cricket", points: 20 },
]

const generateFood = (snake: number[][]) => {
  let newFood: number[]
  let occupied: boolean

  do {
    const row = Math.floor(Math.random() * BOARD_SIZE)
    const col = Math.floor(Math.random() * BOARD_SIZE)
    newFood = [row, col]
    occupied = snake.some((segment) => segment[0] === row && segment[1] === col)
  } while (occupied)

  return newFood
}

const getRandomFoodItem = () => {
  return FOOD_ITEMS[Math.floor(Math.random() * FOOD_ITEMS.length)]
}

export default function SnakeGame() {
  const [gameState, setGameState] = useState<"start" | "playing" | "gameover">("start")
  const [snake, setSnake] = useState(INITIAL_SNAKE)
  const [direction, setDirection] = useState(INITIAL_DIRECTION)
  const [food, setFood] = useState(generateFood(INITIAL_SNAKE))
  const [foodItem, setFoodItem] = useState(getRandomFoodItem())
  const [speed, setSpeed] = useState(INITIAL_SPEED)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string }>>([])
  const [scoreAnimation, setScoreAnimation] = useState(false)
  const directionRef = useRef(direction)

  useEffect(() => {
    directionRef.current = direction
  }, [direction])

  useEffect(() => {
    const stored = localStorage.getItem("snakeHighScore")
    if (stored) setHighScore(Number.parseInt(stored))
  }, [])

  const addParticles = useCallback((x: number, y: number) => {
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: x + Math.random() * 40 - 20,
      y: y + Math.random() * 40 - 20,
      color: ["#22c55e", "#4ade80", "#86efac", "#f43f5e"][Math.floor(Math.random() * 4)],
    }))
    setParticles((prev) => [...prev, ...newParticles])
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)))
    }, 1000)
  }, [])

  const startGame = () => {
    setSnake(INITIAL_SNAKE)
    setDirection(INITIAL_DIRECTION)
    directionRef.current = INITIAL_DIRECTION
    setSpeed(INITIAL_SPEED)
    setScore(0)
    setFood(generateFood(INITIAL_SNAKE))
    setFoodItem(getRandomFoodItem())
    setGameState("playing")
  }

  const checkCollisions = useCallback((head: number[], currentSnake: number[][]) => {
    if (head[0] < 0 || head[0] >= BOARD_SIZE || head[1] < 0 || head[1] >= BOARD_SIZE) {
      return true
    }

    for (let i = 1; i < currentSnake.length; i++) {
      if (head[0] === currentSnake[i][0] && head[1] === currentSnake[i][1]) {
        return true
      }
    }

    return false
  }, [])

  const moveSnake = useCallback(() => {
    if (gameState !== "playing") return

    setSnake((prevSnake) => {
      const currentDirection = directionRef.current
      const newSnake = [...prevSnake]
      const head = newSnake[0]

      let newHead: number[]
      switch (currentDirection) {
        case "UP":
          newHead = [head[0] - 1, head[1]]
          break
        case "DOWN":
          newHead = [head[0] + 1, head[1]]
          break
        case "LEFT":
          newHead = [head[0], head[1] - 1]
          break
        case "RIGHT":
          newHead = [head[0], head[1] + 1]
          break
        default:
          return prevSnake
      }

      newSnake.unshift(newHead)

      if (checkCollisions(newHead, newSnake)) {
        setGameState("gameover")
        if (score > highScore) {
          setHighScore(score)
          localStorage.setItem("snakeHighScore", score.toString())
        }
        return prevSnake
      }

      if (newHead[0] === food[0] && newHead[1] === food[1]) {
        const points = foodItem.points || 10
        setScore((s) => s + points)
        setScoreAnimation(true)
        setTimeout(() => setScoreAnimation(false), 300)
        const cellSize = 400 / BOARD_SIZE
        addParticles(food[1] * cellSize + cellSize / 2, food[0] * cellSize + cellSize / 2)
        setFood(generateFood(newSnake))
        setFoodItem(getRandomFoodItem())
        setSpeed((s) => Math.max(60, s - 2))
      } else {
        newSnake.pop()
      }

      return newSnake
    })
  }, [gameState, food, foodItem, checkCollisions, addParticles, score, highScore])

  const changeDirection = useCallback((newDirection: string) => {
    const currentDirection = directionRef.current
    if (
      (newDirection === "UP" && currentDirection !== "DOWN") ||
      (newDirection === "DOWN" && currentDirection !== "UP") ||
      (newDirection === "LEFT" && currentDirection !== "RIGHT") ||
      (newDirection === "RIGHT" && currentDirection !== "LEFT")
    ) {
      setDirection(newDirection)
      directionRef.current = newDirection
    }
  }, [])

  useEffect(() => {
    if (gameState !== "playing") return

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          e.preventDefault()
          changeDirection("UP")
          break
        case "ArrowDown":
        case "s":
        case "S":
          e.preventDefault()
          changeDirection("DOWN")
          break
        case "ArrowLeft":
        case "a":
        case "A":
          e.preventDefault()
          changeDirection("LEFT")
          break
        case "ArrowRight":
        case "d":
        case "D":
          e.preventDefault()
          changeDirection("RIGHT")
          break
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [gameState, changeDirection])

  useEffect(() => {
    if (gameState !== "playing") return

    const gameTick = setInterval(moveSnake, speed)
    return () => clearInterval(gameTick)
  }, [moveSnake, speed, gameState])

  return (
    <div className="relative z-10 flex flex-col items-center gap-6">
      <GameHeader score={score} highScore={highScore} scoreAnimation={scoreAnimation} />

      <div className="relative">
        {gameState === "start" && <StartScreen onStart={startGame} />}
        {gameState === "gameover" && <GameOverOverlay score={score} highScore={highScore} onRestart={startGame} />}

        <div className={`transition-all duration-300 ${gameState !== "playing" ? "blur-sm scale-95" : ""}`}>
          <GameBoard snake={snake} food={food} foodItem={foodItem} boardSize={BOARD_SIZE} direction={direction} />
          <ParticleSystem particles={particles} />
        </div>
      </div>

      <GameControls onChangeDirection={changeDirection} disabled={gameState !== "playing"} />

      <div className="text-muted-foreground text-sm font-mono tracking-wider text-center">
        <span className="hidden md:inline">Use Arrow Keys or WASD to move</span>
        <span className="md:hidden">Use controls below to move</span>
      </div>
    </div>
  )
}
