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

  const getSegmentDirection = (current: number[], next: number[] | undefined, prev: number[] | undefined) => {
    if (!next && !prev) return null

    const directions: string[] = []

    if (prev) {
      if (prev[0] < current[0]) directions.push("from-top")
      else if (prev[0] > current[0]) directions.push("from-bottom")
      else if (prev[1] < current[1]) directions.push("from-left")
      else if (prev[1] > current[1]) directions.push("from-right")
    }

    if (next) {
      if (next[0] < current[0]) directions.push("to-top")
      else if (next[0] > current[0]) directions.push("to-bottom")
      else if (next[1] < current[1]) directions.push("to-left")
      else if (next[1] > current[1]) directions.push("to-right")
    }

    return directions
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
            relative rounded-sm transition-all duration-75 flex items-center justify-center
            ${!snakeInfo && !isFood ? "bg-card/20" : ""}
          `}
        >
          {snakeInfo?.part === "head" && (
            <div
              className={`absolute inset-0 flex items-center justify-center ${getHeadRotation()} transition-transform duration-75`}
            >
              <div className="relative w-full h-full">
                {/* Snake head shape */}
                <div
                  className="absolute inset-0 rounded-md"
                  style={{
                    background: "linear-gradient(135deg, #22c55e 0%, #15803d 50%, #166534 100%)",
                    clipPath: "polygon(15% 20%, 85% 20%, 100% 50%, 85% 80%, 15% 80%, 0% 50%)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.3), inset 0 1px 2px rgba(255,255,255,0.2)",
                  }}
                />
                {/* Eyes */}
                <div className="absolute top-[25%] left-[20%] w-[22%] h-[22%] bg-white rounded-full shadow-inner">
                  <div className="absolute top-[25%] left-[35%] w-[45%] h-[45%] bg-black rounded-full" />
                </div>
                <div className="absolute top-[25%] right-[20%] w-[22%] h-[22%] bg-white rounded-full shadow-inner">
                  <div className="absolute top-[25%] left-[35%] w-[45%] h-[45%] bg-black rounded-full" />
                </div>
                {/* Forked tongue */}
                <div className="absolute bottom-[-15%] left-1/2 -translate-x-1/2 flex gap-[1px]">
                  <div className="w-[2px] h-[6px] bg-red-500 rounded-full origin-top -rotate-12" />
                  <div className="w-[2px] h-[6px] bg-red-500 rounded-full origin-top rotate-12" />
                </div>
                {/* Scale pattern overlay */}
                <div
                  className="absolute inset-0 opacity-30 rounded-md"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse 40% 60% at 50% 40%, transparent 0%, rgba(0,0,0,0.1) 100%)",
                  }}
                />
              </div>
            </div>
          )}

          {snakeInfo?.part === "body" && (
            <div
              className="absolute inset-[2px] rounded-sm transition-all duration-75"
              style={{
                background: `linear-gradient(90deg, 
                  #166534 0%, 
                  #22c55e 25%, 
                  #4ade80 50%, 
                  #22c55e 75%, 
                  #166534 100%
                )`,
                opacity: Math.max(0.6, 1 - snakeInfo.index * 0.025),
                boxShadow:
                  "inset 0 1px 2px rgba(255,255,255,0.15), inset 0 -1px 2px rgba(0,0,0,0.2), 0 1px 3px rgba(0,0,0,0.2)",
              }}
            >
              {/* Scale pattern */}
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage: `
                    radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255,255,255,0.3) 0%, transparent 50%),
                    radial-gradient(ellipse 80% 50% at 50% 100%, rgba(0,0,0,0.2) 0%, transparent 50%)
                  `,
                }}
              />
              {/* Diamond pattern for scales */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `
                    linear-gradient(45deg, transparent 40%, rgba(0,0,0,0.1) 50%, transparent 60%),
                    linear-gradient(-45deg, transparent 40%, rgba(0,0,0,0.1) 50%, transparent 60%)
                  `,
                  backgroundSize: "6px 6px",
                }}
              />
            </div>
          )}

          {snakeInfo?.part === "tail" && (
            <div
              className="absolute inset-[3px] transition-all duration-75"
              style={{
                background: "linear-gradient(90deg, #166534 0%, #22c55e 50%, #15803d 100%)",
                clipPath: "polygon(0% 30%, 100% 50%, 0% 70%)",
                opacity: 0.8,
                boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
              }}
            />
          )}

          {isFood && (
            <div className="absolute inset-0 flex items-center justify-center animate-[food-bounce_0.6s_ease-in-out_infinite]">
              <div className="relative">
                {/* Glow effect */}
                <div
                  className="absolute inset-0 blur-md rounded-full"
                  style={{
                    background:
                      foodItem.points && foodItem.points > 10
                        ? "radial-gradient(circle, rgba(250,204,21,0.6) 0%, transparent 70%)"
                        : "radial-gradient(circle, rgba(239,68,68,0.4) 0%, transparent 70%)",
                    transform: "scale(2)",
                  }}
                />
                {/* Food emoji */}
                <span
                  className="relative text-base drop-shadow-lg"
                  style={{
                    filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
                    fontSize: "clamp(14px, 4vw, 18px)",
                  }}
                >
                  {foodItem.emoji}
                </span>
                {/* Bonus indicator for special food */}
                {foodItem.points && foodItem.points > 10 && (
                  <span className="absolute -top-1 -right-1 text-[8px] font-bold text-yellow-400 animate-pulse">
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
    <div className="relative p-1 rounded-2xl bg-gradient-to-br from-green-900/30 via-emerald-900/20 to-green-900/30">
      <div
        className="relative rounded-xl overflow-hidden bg-gradient-to-br from-amber-950/90 via-stone-900/95 to-amber-950/90 backdrop-blur-sm p-2"
        style={{
          boxShadow: `
            inset 0 0 60px rgba(0,0,0,0.6),
            0 0 30px rgba(34,197,94,0.15),
            0 0 60px rgba(34,197,94,0.1)
          `,
        }}
      >
        {/* Natural grass/ground texture */}
        <div
          className="absolute inset-2 opacity-20"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 30%, rgba(34,197,94,0.1) 0%, transparent 30%),
              radial-gradient(circle at 80% 70%, rgba(34,197,94,0.1) 0%, transparent 30%),
              radial-gradient(circle at 50% 50%, rgba(120,113,108,0.1) 0%, transparent 50%)
            `,
          }}
        />

        <div
          className="relative grid gap-[1px]"
          style={{
            gridTemplateColumns: `repeat(${boardSize}, 1fr)`,
            gridTemplateRows: `repeat(${boardSize}, 1fr)`,
            width: "min(400px, 85vw)",
            height: "min(400px, 85vw)",
          }}
        >
          {cells}
        </div>
      </div>
    </div>
  )
})

export default GameBoard
