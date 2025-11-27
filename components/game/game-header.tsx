"use client"

import { Trophy, Zap } from "lucide-react"

interface GameHeaderProps {
  score: number
  highScore: number
  scoreAnimation: boolean
}

export default function GameHeader({ score, highScore, scoreAnimation }: GameHeaderProps) {
  return (
    <div className="flex flex-col items-center gap-6">
      {/* Logo/Title */}
      <div className="relative flex flex-col items-center">
        <span className="text-[10px] font-mono tracking-[0.5em] text-white/40 uppercase mb-2">Mission</span>
        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white">SNAKE</h1>
        <div className="mt-1 h-[2px] w-24 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      </div>

      {/* Score display */}
      <div className="flex items-center gap-8">
        {/* Current Score */}
        <div className="flex flex-col items-center gap-1">
          <span className="text-[10px] font-mono tracking-[0.3em] text-white/40 uppercase flex items-center gap-2">
            <Zap className="w-3 h-3" />
            Score
          </span>
          <div className="relative">
            <span
              className={`text-3xl md:text-4xl font-mono font-bold text-white transition-all duration-150 ${
                scoreAnimation ? "scale-125 text-accent" : "scale-100"
              }`}
            >
              {score.toString().padStart(5, "0")}
            </span>
            {scoreAnimation && <div className="absolute inset-0 bg-accent/20 blur-xl -z-10" />}
          </div>
        </div>

        {/* Divider */}
        <div className="h-12 w-[1px] bg-white/20" />

        {/* High Score */}
        <div className="flex flex-col items-center gap-1">
          <span className="text-[10px] font-mono tracking-[0.3em] text-white/40 uppercase flex items-center gap-2">
            <Trophy className="w-3 h-3" />
            Record
          </span>
          <span className="text-3xl md:text-4xl font-mono font-bold text-white/60">
            {highScore.toString().padStart(5, "0")}
          </span>
        </div>
      </div>
    </div>
  )
}
