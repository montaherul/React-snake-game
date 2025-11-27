"use client"

import { Trophy, RotateCcw, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface GameOverOverlayProps {
  score: number
  highScore: number
  onRestart: () => void
}

export default function GameOverOverlay({ score, highScore, onRestart }: GameOverOverlayProps) {
  const isNewHighScore = score >= highScore && score > 0

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-md" />

      <div className="relative z-10 flex flex-col items-center gap-8 p-8 text-center animate-in fade-in zoom-in duration-300">
        {/* Status Icon */}
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-2 border-red-500/50 flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
        </div>

        {/* Title */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-mono tracking-[0.5em] text-red-500/60 uppercase">Status</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">MISSION FAILED</h2>
        </div>

        {/* New High Score Badge */}
        {isNewHighScore && (
          <div className="flex items-center gap-2 px-4 py-2 border border-accent/50 text-accent">
            <Trophy className="w-4 h-4" />
            <span className="text-sm font-mono tracking-wider uppercase">New Record</span>
          </div>
        )}

        {/* Score Display */}
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] font-mono tracking-[0.3em] text-white/40 uppercase">Final Score</span>
            <span className="text-4xl font-mono font-bold text-white">{score.toString().padStart(5, "0")}</span>
          </div>

          <div className="h-12 w-[1px] bg-white/20" />

          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] font-mono tracking-[0.3em] text-white/40 uppercase">Record</span>
            <span className="text-4xl font-mono font-bold text-white/60">
              {Math.max(score, highScore).toString().padStart(5, "0")}
            </span>
          </div>
        </div>

        {/* Restart Button */}
        <Button
          onClick={onRestart}
          size="lg"
          className="gap-3 px-12 py-7 text-lg font-bold bg-white text-black hover:bg-white/90
            transition-all duration-300 rounded-none mt-4"
        >
          <RotateCcw className="w-5 h-5" />
          RETRY
        </Button>
      </div>
    </div>
  )
}
