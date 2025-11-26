"use client"

import { Play, Gamepad2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface StartScreenProps {
  onStart: () => void
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center rounded-2xl overflow-hidden">
      <div className="absolute inset-0 bg-background/90 backdrop-blur-md" />

      <div className="relative z-10 flex flex-col items-center gap-8 p-8 text-center animate-in fade-in zoom-in duration-500">
        {/* Animated Snake Icon */}
        <div className="relative">
          <div className="w-24 h-24 rounded-2xl bg-primary/20 border-2 border-primary flex items-center justify-center animate-[float_3s_ease-in-out_infinite]">
            <Gamepad2 className="w-12 h-12 text-primary" />
          </div>
          <div className="absolute -inset-4 bg-primary/20 blur-3xl -z-10 animate-pulse" />
        </div>

        {/* Welcome Text */}
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl md:text-4xl font-black text-foreground tracking-tight">Ready to Play?</h2>
          <p className="text-muted-foreground max-w-xs">
            Use arrow keys or WASD to control the snake. Eat food to grow and score points!
          </p>
        </div>

        {/* Start Button */}
        <Button
          onClick={onStart}
          size="lg"
          className="gap-2 px-10 py-7 text-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground
            shadow-[0_0_20px_var(--primary),0_0_40px_var(--primary)]
            hover:shadow-[0_0_30px_var(--primary),0_0_60px_var(--primary)]
            transition-all duration-300 animate-pulse"
        >
          <Play className="w-6 h-6" />
          Start Game
        </Button>

        {/* Keyboard hints */}
        <div className="hidden md:flex items-center gap-2 text-muted-foreground text-sm">
          <kbd className="px-2 py-1 rounded bg-card border border-border font-mono text-xs">↑</kbd>
          <kbd className="px-2 py-1 rounded bg-card border border-border font-mono text-xs">↓</kbd>
          <kbd className="px-2 py-1 rounded bg-card border border-border font-mono text-xs">←</kbd>
          <kbd className="px-2 py-1 rounded bg-card border border-border font-mono text-xs">→</kbd>
          <span className="mx-2">or</span>
          <kbd className="px-2 py-1 rounded bg-card border border-border font-mono text-xs">W</kbd>
          <kbd className="px-2 py-1 rounded bg-card border border-border font-mono text-xs">A</kbd>
          <kbd className="px-2 py-1 rounded bg-card border border-border font-mono text-xs">S</kbd>
          <kbd className="px-2 py-1 rounded bg-card border border-border font-mono text-xs">D</kbd>
        </div>
      </div>
    </div>
  )
}
