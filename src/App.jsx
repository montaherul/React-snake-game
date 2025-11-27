"use client"

import { useState, useEffect, useCallback, useRef } from "react"

const GRID_SIZE = 25
const CELL_SIZE = 20
const INITIAL_SPEED = 120
const SPEED_INCREMENT = 2
const MIN_SPEED = 50

const FOOD_TYPES = [
  { emoji: "🛰️", points: 10, name: "Satellite" },
  { emoji: "☄️", points: 15, name: "Comet" },
  { emoji: "🌍", points: 20, name: "Earth" },
  { emoji: "🌙", points: 12, name: "Moon" },
  { emoji: "⭐", points: 25, name: "Star" },
  { emoji: "🚀", points: 30, name: "Rocket" },
  { emoji: "🌌", points: 35, name: "Galaxy" },
  { emoji: "🪐", points: 20, name: "Saturn" },
]

const DIRECTIONS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
}

function generateStars(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 3,
  }))
}

function StarsBackground() {
  const [stars] = useState(() => generateStars(100))

  return (
    <div className="stars-bg">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

function SpaceXLogo() {
  return (
    <svg viewBox="0 0 400 50" fill="currentColor" style={{ width: 120, height: 15 }}>
      <path d="M37.5 30.5c-5.3 4.4-11.5 6.6-17.8 6.6-7.3 0-11.5-3.6-11.5-10.4 0-8.5 6.4-18.1 20.1-18.1 4.4 0 8.7.7 13.4 2.3l3.3-7.9C39.4 1 33.9 0 28.3 0 11.2 0 0 10.4 0 25.9 0 38.1 8.4 46 21.7 46c8.5 0 15.6-2.9 21.7-8.4l-5.9-7.1zm27.7-24.3h-12l-4.9 39.2h12l1.4-10.6h3.7c13.7 0 22.9-5.2 22.9-16.9 0-8.5-6-11.7-23.1-11.7zm6.9 19.2H69l1.4-9.8h3.5c6.7 0 9.5 1.4 9.5 4.9 0 3.8-3.7 4.9-11.3 4.9zm58-19.2l-6.4 20.3L119.5 6.2h-13.6L94.7 45.4h11.2l6.4-20.5 4.1 20.5h8.1l6.4-20.5 4.2 20.5h12.2l-5.9-39.2h-11.3zM178.3 0c-16.9 0-26.7 10.7-26.7 24.5 0 13.8 9.1 21.5 24.4 21.5 8 0 15.6-2.9 21.9-7.4l-5.9-7.5c-4.5 3.4-10.7 5.5-15 5.5-7.9 0-12.3-4-12.3-11.6 0-9.9 6.4-15.3 14.7-15.3 4.9 0 9.7 1.4 14.7 4.2l4.4-8.1C192.3 2 184.4 0 178.3 0zm31.5 6.2l-4.9 39.2h33.7l1.4-9.4h-21.9l1.1-8.1h18.6l1.4-9.4h-18.6l.9-7h21.2l1.4-9.4h-33.3v4.1zm80.7 0l-14.7 15.9-5.7-15.9h-13.6l11.2 25.4-10.6 13.8h14.2l9.2-11.2 9.5 11.2h14.2l-15.2-18.4 14.5-20.8h-13z" />
    </svg>
  )
}

function RocketIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L12 4M12 4C12 4 8 8 8 14C8 16 10 18 12 18C14 18 16 16 16 14C16 8 12 4 12 4Z" />
      <path d="M12 18V22" />
      <path d="M8 14L4 16L8 18" />
      <path d="M16 14L20 16L16 18" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  )
}

function GameHeader({ score, highScore, speed }) {
  const missionTime = Math.floor((INITIAL_SPEED - speed) / SPEED_INCREMENT)

  return (
    <div className="game-header">
      <div className="mission-badge">
        <RocketIcon />
        <div>
          <div className="mission-title">Mission</div>
          <div className="mission-name">SNAKE-X</div>
        </div>
      </div>
      <div className="stats-panel">
        <div className="stat-item">
          <div className="stat-label">Score</div>
          <div className="stat-value highlight">{score.toString().padStart(5, "0")}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Record</div>
          <div className="stat-value">{highScore.toString().padStart(5, "0")}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">T+ Level</div>
          <div className="stat-value">{missionTime}</div>
        </div>
      </div>
    </div>
  )
}

function GameBoard({ snake, food, foodType, direction }) {
  const getRotation = () => {
    switch (direction) {
      case "UP":
        return "0deg"
      case "DOWN":
        return "180deg"
      case "LEFT":
        return "-90deg"
      case "RIGHT":
        return "90deg"
      default:
        return "0deg"
    }
  }

  const renderCell = (x, y) => {
    const isHead = snake[0]?.x === x && snake[0]?.y === y
    const bodyIndex = snake.findIndex((seg, i) => i > 0 && seg.x === x && seg.y === y)
    const isBody = bodyIndex > 0
    const isTail = snake.length > 1 && snake[snake.length - 1]?.x === x && snake[snake.length - 1]?.y === y
    const isFood = food?.x === x && food?.y === y
    const isGridLine = x % 5 === 0 || y % 5 === 0

    let className = "cell"
    if (isGridLine && !isHead && !isBody && !isTail && !isFood) {
      className += " grid-line"
    }

    return (
      <div
        key={`${x}-${y}`}
        className={className}
        style={{
          width: CELL_SIZE,
          height: CELL_SIZE,
        }}
      >
        {isHead && (
          <div
            className="snake-head"
            style={{
              width: "100%",
              height: "100%",
              transform: `rotate(${getRotation()})`,
            }}
          />
        )}
        {isBody && !isTail && (
          <div
            className="snake-body"
            style={{
              width: "100%",
              height: "100%",
              opacity: 1 - (bodyIndex / snake.length) * 0.4,
            }}
          />
        )}
        {isTail && <div className="snake-tail" style={{ width: "100%", height: "100%" }} />}
        {isFood && (
          <div className="food">
            <span className="food-emoji">{foodType?.emoji}</span>
          </div>
        )}
      </div>
    )
  }

  const cells = []
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      cells.push(renderCell(x, y))
    }
  }

  return (
    <div className="board-container">
      <div className="corner-bracket top-left" />
      <div className="corner-bracket top-right" />
      <div className="corner-bracket bottom-left" />
      <div className="corner-bracket bottom-right" />
      <div
        className="board-grid"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)`,
        }}
      >
        {cells}
      </div>
    </div>
  )
}

function GameControls({ onDirectionChange, disabled }) {
  return (
    <div className="controls-container">
      <div className="controls-row">
        <button className="control-btn" onClick={() => onDirectionChange("UP")} disabled={disabled}>
          ▲
        </button>
      </div>
      <div className="controls-row">
        <button className="control-btn" onClick={() => onDirectionChange("LEFT")} disabled={disabled}>
          ◄
        </button>
        <button className="control-btn" onClick={() => onDirectionChange("DOWN")} disabled={disabled}>
          ▼
        </button>
        <button className="control-btn" onClick={() => onDirectionChange("RIGHT")} disabled={disabled}>
          ►
        </button>
      </div>
    </div>
  )
}

function StartScreen({ onStart, highScore }) {
  return (
    <div className="overlay">
      <SpaceXLogo />
      <div className="overlay-title" style={{ marginTop: 24 }}>
        Mission Briefing
      </div>
      <h1 className="overlay-heading">Snake-X</h1>
      <div className="overlay-stats">
        <div className="overlay-stat">
          <div className="overlay-stat-label">Record Score</div>
          <div className="overlay-stat-value">{highScore}</div>
        </div>
        <div className="overlay-stat">
          <div className="overlay-stat-label">Grid Size</div>
          <div className="overlay-stat-value">
            {GRID_SIZE}×{GRID_SIZE}
          </div>
        </div>
      </div>
      <button className="spacex-btn spacex-btn-primary" onClick={onStart}>
        Launch Mission
      </button>
      <div className="keyboard-hint" style={{ marginTop: 24 }}>
        <span className="key-hint">
          <span className="key">↑</span>
          <span className="key">↓</span>
          <span className="key">←</span>
          <span className="key">→</span>
          <span style={{ marginLeft: 4 }}>or</span>
          <span className="key" style={{ marginLeft: 4 }}>
            W
          </span>
          <span className="key">A</span>
          <span className="key">S</span>
          <span className="key">D</span>
        </span>
      </div>
    </div>
  )
}

function GameOverScreen({ score, highScore, onRestart, isNewRecord }) {
  return (
    <div className="overlay">
      <div className="overlay-title">Mission Status</div>
      <h1 className="overlay-heading" style={{ color: isNewRecord ? "#00a3ff" : "#ff6b00" }}>
        {isNewRecord ? "New Record" : "Mission Failed"}
      </h1>
      <div className="overlay-stats">
        <div className="overlay-stat">
          <div className="overlay-stat-label">Final Score</div>
          <div className="overlay-stat-value" style={{ color: "#00a3ff" }}>
            {score}
          </div>
        </div>
        <div className="overlay-stat">
          <div className="overlay-stat-label">Best Score</div>
          <div className="overlay-stat-value">{highScore}</div>
        </div>
      </div>
      <button className="spacex-btn spacex-btn-primary" onClick={onRestart}>
        Retry Mission
      </button>
    </div>
  )
}

function StatusBar({ gameState }) {
  return (
    <div className="status-bar">
      <div className="status-indicator">
        <div className={`status-dot ${gameState === "playing" ? "" : "warning"}`} />
        <span>{gameState === "playing" ? "ACTIVE" : gameState === "idle" ? "STANDBY" : "TERMINATED"}</span>
      </div>
      <div style={{ letterSpacing: 2 }}>SPACEX SNAKE MISSION CONTROL v1.0</div>
      <div className="keyboard-hint">
        <span className="key-hint">
          <span className="key">P</span> PAUSE
        </span>
      </div>
    </div>
  )
}

function App() {
  const [gameState, setGameState] = useState("idle") // idle, playing, paused, gameover
  const [snake, setSnake] = useState([{ x: Math.floor(GRID_SIZE / 2), y: Math.floor(GRID_SIZE / 2) }])
  const [direction, setDirection] = useState("UP")
  const [nextDirection, setNextDirection] = useState("UP")
  const [food, setFood] = useState(null)
  const [foodType, setFoodType] = useState(FOOD_TYPES[0])
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => {
    if (typeof window !== "undefined") {
      return Number.parseInt(localStorage.getItem("spacex-snake-highscore") || "0", 10)
    }
    return 0
  })
  const [speed, setSpeed] = useState(INITIAL_SPEED)
  const [isNewRecord, setIsNewRecord] = useState(false)

  const gameLoopRef = useRef(null)

  const generateFood = useCallback(() => {
    let newFood
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      }
    } while (snake.some((seg) => seg.x === newFood.x && seg.y === newFood.y))

    setFood(newFood)
    setFoodType(FOOD_TYPES[Math.floor(Math.random() * FOOD_TYPES.length)])
  }, [snake])

  const startGame = useCallback(() => {
    const centerX = Math.floor(GRID_SIZE / 2)
    const centerY = Math.floor(GRID_SIZE / 2)
    setSnake([{ x: centerX, y: centerY }])
    setDirection("UP")
    setNextDirection("UP")
    setScore(0)
    setSpeed(INITIAL_SPEED)
    setIsNewRecord(false)
    setGameState("playing")

    // Generate initial food
    let newFood
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      }
    } while (newFood.x === centerX && newFood.y === centerY)
    setFood(newFood)
    setFoodType(FOOD_TYPES[Math.floor(Math.random() * FOOD_TYPES.length)])
  }, [])

  const handleDirectionChange = useCallback(
    (newDir) => {
      if (gameState !== "playing") return

      const opposites = { UP: "DOWN", DOWN: "UP", LEFT: "RIGHT", RIGHT: "LEFT" }
      if (opposites[newDir] !== direction) {
        setNextDirection(newDir)
      }
    },
    [gameState, direction],
  )

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState === "idle") {
        if (e.key === "Enter" || e.key === " ") {
          startGame()
        }
        return
      }

      if (gameState === "gameover") {
        if (e.key === "Enter" || e.key === " ") {
          startGame()
        }
        return
      }

      if (e.key === "p" || e.key === "P") {
        setGameState((prev) => (prev === "playing" ? "paused" : prev === "paused" ? "playing" : prev))
        return
      }

      const keyMap = {
        ArrowUp: "UP",
        w: "UP",
        W: "UP",
        ArrowDown: "DOWN",
        s: "DOWN",
        S: "DOWN",
        ArrowLeft: "LEFT",
        a: "LEFT",
        A: "LEFT",
        ArrowRight: "RIGHT",
        d: "RIGHT",
        D: "RIGHT",
      }

      if (keyMap[e.key]) {
        e.preventDefault()
        handleDirectionChange(keyMap[e.key])
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [gameState, startGame, handleDirectionChange])

  // Game loop
  useEffect(() => {
    if (gameState !== "playing") {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current)
      }
      return
    }

    gameLoopRef.current = setInterval(() => {
      setSnake((prevSnake) => {
        setDirection(nextDirection)
        const head = prevSnake[0]
        const dir = DIRECTIONS[nextDirection]
        const newHead = {
          x: head.x + dir.x,
          y: head.y + dir.y,
        }

        // Check wall collision
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setGameState("gameover")
          if (score > highScore) {
            setHighScore(score)
            setIsNewRecord(true)
            localStorage.setItem("spacex-snake-highscore", score.toString())
          }
          return prevSnake
        }

        // Check self collision
        if (prevSnake.some((seg) => seg.x === newHead.x && seg.y === newHead.y)) {
          setGameState("gameover")
          if (score > highScore) {
            setHighScore(score)
            setIsNewRecord(true)
            localStorage.setItem("spacex-snake-highscore", score.toString())
          }
          return prevSnake
        }

        const newSnake = [newHead, ...prevSnake]

        // Check food collision
        if (food && newHead.x === food.x && newHead.y === food.y) {
          setScore((prev) => prev + foodType.points)
          setSpeed((prev) => Math.max(MIN_SPEED, prev - SPEED_INCREMENT))
          generateFood()
        } else {
          newSnake.pop()
        }

        return newSnake
      })
    }, speed)

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current)
      }
    }
  }, [gameState, nextDirection, food, foodType, score, highScore, speed, generateFood])

  return (
    <>
      <StarsBackground />
      <div className="game-container">
        <div className="game-wrapper">
          <GameHeader score={score} highScore={highScore} speed={speed} />

          <div style={{ position: "relative" }}>
            <GameBoard snake={snake} food={food} foodType={foodType} direction={direction} />

            {gameState === "idle" && <StartScreen onStart={startGame} highScore={highScore} />}

            {gameState === "gameover" && (
              <GameOverScreen score={score} highScore={highScore} onRestart={startGame} isNewRecord={isNewRecord} />
            )}

            {gameState === "paused" && (
              <div className="overlay">
                <div className="overlay-title">Mission Status</div>
                <h1 className="overlay-heading">Paused</h1>
                <button className="spacex-btn spacex-btn-primary" onClick={() => setGameState("playing")}>
                  Resume
                </button>
              </div>
            )}
          </div>

          <GameControls onDirectionChange={handleDirectionChange} disabled={gameState !== "playing"} />

          <StatusBar gameState={gameState} />
        </div>
      </div>
    </>
  )
}

export default App
