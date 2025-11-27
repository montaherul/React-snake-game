"use client"

import { memo } from "react"

interface FoodItem {
  emoji: string
  name: string
  points?: number
}

interface GameBoardProps {
  snake: number[][]
  food: number[]
  foodItem: FoodItem
  boardSize: number
  direction: string
}

const GameBoard = memo(function GameBoard({ snake, food, foodItem, boardSize, direction }: GameBoardProps) {
  const cells = []

  const isSnake = (row: number, col: number) => {
    const match = snake.find((segment) => segment[0] === row && segment[1] === col)
    if (match) {
      const index = snake.indexOf(match)
      return { part: index === 0 ? "head" : index === snake.length - 1 ? "tail" : "body", index }
    }
    return null
  }

  const getHeadRotation = () => {
    switch (direction) {
      case "UP":
        return "rotate-0"
      case "DOWN":
        return "rotate-180"
      case "LEFT":
        return "-rotate-90"
      case "RIGHT":
        return "rotate-90"
      default:
        return "rotate-0"
    }
  }

  for (let r = 0; r < boardSize; r++) {
    for (let c = 0; c < boardSize; c++) {
      const isFood = r === food[0] && c === food[1]
      const snakeInfo = isSnake(r, c)

      cells.push(
        <div
          key={`${r}-${c}`}
          className={`
            relative transition-all duration-75 flex items-center justify-center
            ${!snakeInfo && !isFood ? "bg-white/[0.02]" : ""}
          `}
        >
          {snakeInfo?.part === "head" && (
            <div
              className={`absolute inset-0 flex items-center justify-center ${getHeadRotation()} transition-transform duration-75`}
            >
              <div className="relative w-full h-full">
                {/* Rocket body */}
                <div
                  className="absolute inset-[1px]"
                  style={{
                    background: "linear-gradient(180deg, #ffffff 0%, #e0e0e0 40%, #c0c0c0 100%)",
                    clipPath: "polygon(50% 0%, 85% 25%, 85% 85%, 65% 100%, 35% 100%, 15% 85%, 15% 25%)",
                    boxShadow: "0 0 15px rgba(255,255,255,0.5), inset 0 0 10px rgba(0,0,0,0.1)",
                  }}
                />
                {/* Window/cockpit */}
                <div
                  className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[30%] h-[25%] rounded-full"
                  style={{
                    background: "linear-gradient(180deg, #4a90d9 0%, #1a5fa5 100%)",
                    boxShadow: "inset 0 1px 3px rgba(255,255,255,0.5), 0 0 8px rgba(74,144,217,0.6)",
                  }}
                />
                {/* Thruster glow */}
                <div
                  className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[40%] h-[30%] animate-[thruster_0.2s_ease-in-out_infinite]"
                  style={{
                    background: "linear-gradient(180deg, #ff6b35 0%, #f7931e 50%, transparent 100%)",
                    borderRadius: "0 0 50% 50%",
                    filter: "blur(2px)",
                  }}
                />
              </div>
            </div>
          )}

          {snakeInfo?.part === "body" && (
            <div
              className="absolute inset-[2px] transition-all duration-75"
              style={{
                background: `linear-gradient(90deg, 
                  #909090 0%, 
                  #d0d0d0 25%, 
                  #ffffff 50%, 
                  #d0d0d0 75%, 
                  #909090 100%
                )`,
                opacity: Math.max(0.5, 1 - snakeInfo.index * 0.02),
                borderRadius: "2px",
                boxShadow: "0 0 10px rgba(255,255,255,0.2), inset 0 1px 2px rgba(255,255,255,0.3)",
              }}
            >
              {/* Panel lines */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: "linear-gradient(90deg, transparent 45%, rgba(0,0,0,0.2) 50%, transparent 55%)",
                }}
              />
            </div>
          )}

          {snakeInfo?.part === "tail" && (
            <div
              className="absolute inset-[4px] transition-all duration-75"
              style={{
                background: "linear-gradient(90deg, #808080 0%, #b0b0b0 50%, #808080 100%)",
                clipPath: "polygon(20% 30%, 100% 50%, 20% 70%)",
                opacity: 0.7,
                boxShadow: "0 0 8px rgba(255,255,255,0.15)",
              }}
            />
          )}

          {isFood && (
            <div className="absolute inset-0 flex items-center justify-center animate-[food-bounce_1s_ease-in-out_infinite]">
              <div className="relative">
                {/* Blue tech glow */}
                <div
                  className="absolute inset-0 blur-lg rounded-full"
                  style={{
                    background: "radial-gradient(circle, rgba(100,150,255,0.6) 0%, transparent 70%)",
                    transform: "scale(2.5)",
                  }}
                />
                {/* Food emoji */}
                <span
                  className="relative drop-shadow-lg"
                  style={{
                    filter: "drop-shadow(0 0 8px rgba(100,150,255,0.8))",
                    fontSize: "clamp(16px, 3.5vw, 20px)",
                  }}
                >
                  {foodItem.emoji}
                </span>
                {/* Points indicator */}
                {foodItem.points && (
                  <span className="absolute -top-2 -right-2 text-[9px] font-bold text-accent font-mono">
                    +{foodItem.points}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>,
      )
    }
  }

  return (
    <div className="relative">
      {/* Outer frame */}
      <div className="absolute -inset-3 border border-white/10" />
      <div className="absolute -inset-1 border border-white/20" />

      {/* Corner brackets */}
      <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-white/40" />
      <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-white/40" />
      <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-white/40" />
      <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-white/40" />

      {/* Main board container */}
      <div
        className="relative overflow-hidden bg-black/90 backdrop-blur-sm"
        style={{
          boxShadow: "inset 0 0 80px rgba(0,0,0,0.8), 0 0 40px rgba(100,150,255,0.1)",
          border: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        {/* Scan line effect */}
        <div
          className="absolute inset-0 pointer-events-none opacity-5"
          style={{
            background:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
          }}
        />

        {/* Grid */}
        <div
          className="relative grid gap-[1px] p-1"
          style={{
            gridTemplateColumns: `repeat(${boardSize}, 1fr)`,
            gridTemplateRows: `repeat(${boardSize}, 1fr)`,
            width: "min(550px, 90vw)",
            height: "min(550px, 90vw)",
          }}
        >
          {cells}
        </div>
      </div>

      {/* Status indicators */}
      <div className="absolute -bottom-8 left-0 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-[10px] font-mono text-white/40 tracking-wider">ACTIVE</span>
      </div>
      <div className="absolute -bottom-8 right-0 text-[10px] font-mono text-white/40 tracking-wider">
        GRID {boardSize}x{boardSize}
      </div>
    </div>
  )
})

export default GameBoard
