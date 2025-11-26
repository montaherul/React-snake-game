"use client"

import { Trophy, Zap } from "lucide-react"

interface GameHeaderProps {
  score: number
  highScore: number
  scoreAnimation: boolean
}

export default function GameHeader({ score, highScore, scoreAnimation }: GameHeaderProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Title */}
      <div className="relative">
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-[shimmer_3s_linear_infinite] bg-[length:200%_auto]">
          SNAKE
        </h1>
        <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-xl -z-10" />
      </div>

      {/* Score display */}
      <div className="flex items-center gap-6">
        {/* Current Score */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-card/50 backdrop-blur-sm border border-primary/20">
          <Zap className="w-5 h-5 text-primary" />
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Score</span>
            <span
              className={`text-2xl font-bold font-mono text-primary transition-transform ${
                scoreAnimation ? "scale-125" : "scale-100"
              }`}
            >
              {score.toString().padStart(4, "0")}
            </span>
          </div>
        </div>

        {/* High Score */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-card/50 backdrop-blur-sm border border-accent/20">
          <Trophy className="w-5 h-5 text-accent" />
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Best</span>
            <span className="text-2xl font-bold font-mono text-accent">{highScore.toString().padStart(4, "0")}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
