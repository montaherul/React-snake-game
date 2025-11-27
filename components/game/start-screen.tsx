"use client"

import { Play, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"

interface StartScreenProps {
  onStart: () => void
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-md" />

      <div className="relative z-10 flex flex-col items-center gap-10 p-8 text-center animate-in fade-in zoom-in duration-500">
        {/* Rocket Icon */}
        <div className="relative">
          <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center animate-[float_4s_ease-in-out_infinite]">
            <Rocket className="w-10 h-10 text-white" />
          </div>
          <div className="absolute -inset-4 border border-white/10 rounded-full" />
          <div className="absolute -inset-8 border border-white/5 rounded-full" />
        </div>

        {/* Welcome Text */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-mono tracking-[0.5em] text-white/40 uppercase">Initialize</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Ready for Launch</h2>
          <p className="text-white/50 max-w-xs text-sm font-light">
            Navigate through space. Collect energy. Set records.
          </p>
        </div>

        {/* Start Button */}
        <Button
          onClick={onStart}
          size="lg"
          className="gap-3 px-12 py-7 text-lg font-bold bg-white text-black hover:bg-white/90
            transition-all duration-300 rounded-none"
        >
          <Play className="w-5 h-5" />
          LAUNCH
        </Button>

        {/* Keyboard hints */}
        <div className="hidden md:flex items-center gap-4 text-white/30 text-xs font-mono tracking-wider">
          <div className="flex gap-1">
            <kbd className="px-2 py-1 border border-white/20 text-[10px]">W</kbd>
            <kbd className="px-2 py-1 border border-white/20 text-[10px]">A</kbd>
            <kbd className="px-2 py-1 border border-white/20 text-[10px]">S</kbd>
            <kbd className="px-2 py-1 border border-white/20 text-[10px]">D</kbd>
          </div>
          <span className="text-white/20">/</span>
          <div className="flex gap-1">
            <kbd className="px-2 py-1 border border-white/20 text-[10px]">↑</kbd>
            <kbd className="px-2 py-1 border border-white/20 text-[10px]">↓</kbd>
            <kbd className="px-2 py-1 border border-white/20 text-[10px]">←</kbd>
            <kbd className="px-2 py-1 border border-white/20 text-[10px]">→</kbd>
          </div>
        </div>
      </div>
    </div>
  )
}
