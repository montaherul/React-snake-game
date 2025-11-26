"use client"

import { Trophy, RotateCcw, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

interface GameOverOverlayProps {
  score: number
  highScore: number
  onRestart: () => void
}

export default function GameOverOverlay({ score, highScore, onRestart }: GameOverOverlayProps) {
  const isNewHighScore = score >= highScore && score > 0

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center rounded-2xl overflow-hidden">
      <div className="absolute inset-0 bg-background/90 backdrop-blur-md" />

      <div className="relative z-10 flex flex-col items-center gap-6 p-8 text-center animate-in fade-in zoom-in duration-300">
        {/* Game Over Title */}
        <div className="relative">
          <h2 className="text-4xl md:text-5xl font-black text-destructive tracking-tight">GAME OVER</h2>
          <div className="absolute -inset-2 bg-destructive/20 blur-2xl -z-10" />
        </div>

        {/* Score Display */}
        <div className="flex flex-col items-center gap-4">
          {isNewHighScore && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/50 animate-pulse">
              <Sparkles className="w-5 h-5 text-accent" />
              <span className="text-accent font-bold text-sm uppercase tracking-wider">New High Score!</span>
            </div>
          )}

          <div className="flex items-center gap-4">
            <div className="flex flex-col items-center p-4 rounded-xl bg-card/50 border border-border/50">
              <span className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Score</span>
              <span className="text-3xl font-bold font-mono text-primary">{score.toString().padStart(4, "0")}</span>
            </div>

            <div className="flex flex-col items-center p-4 rounded-xl bg-card/50 border border-border/50">
              <div className="flex items-center gap-1 mb-1">
                <Trophy className="w-3 h-3 text-accent" />
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Best</span>
              </div>
              <span className="text-3xl font-bold font-mono text-accent">
                {Math.max(score, highScore).toString().padStart(4, "0")}
              </span>
            </div>
          </div>
        </div>

        {/* Restart Button */}
        <Button
          onClick={onRestart}
          size="lg"
          className="gap-2 px-8 py-6 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground
            shadow-[0_0_20px_var(--primary),0_0_40px_var(--primary)]
            hover:shadow-[0_0_30px_var(--primary),0_0_60px_var(--primary)]
            transition-all duration-300"
        >
          <RotateCcw className="w-5 h-5" />
          Play Again
        </Button>
      </div>
    </div>
  )
}
