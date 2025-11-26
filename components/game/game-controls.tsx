"use client"

import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"

interface GameControlsProps {
  onChangeDirection: (direction: string) => void
  disabled: boolean
}

export default function GameControls({ onChangeDirection, disabled }: GameControlsProps) {
  const handleTouch = (direction: string) => {
    if (!disabled) {
      onChangeDirection(direction)
    }
  }

  return (
    <div className="md:hidden flex flex-col items-center gap-2 mt-4">
      {/* Up button */}
      <button
        onTouchStart={() => handleTouch("UP")}
        onClick={() => handleTouch("UP")}
        disabled={disabled}
        className="w-16 h-16 rounded-xl bg-card/50 backdrop-blur-sm border border-primary/30 
          flex items-center justify-center text-primary transition-all
          active:scale-95 active:bg-primary/20 disabled:opacity-50
          shadow-[0_0_15px_var(--primary)]"
        aria-label="Move up"
      >
        <ChevronUp className="w-8 h-8" />
      </button>

      {/* Middle row */}
      <div className="flex gap-2">
        <button
          onTouchStart={() => handleTouch("LEFT")}
          onClick={() => handleTouch("LEFT")}
          disabled={disabled}
          className="w-16 h-16 rounded-xl bg-card/50 backdrop-blur-sm border border-primary/30 
            flex items-center justify-center text-primary transition-all
            active:scale-95 active:bg-primary/20 disabled:opacity-50
            shadow-[0_0_15px_var(--primary)]"
          aria-label="Move left"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <div className="w-16 h-16" /> {/* Spacer */}
        <button
          onTouchStart={() => handleTouch("RIGHT")}
          onClick={() => handleTouch("RIGHT")}
          disabled={disabled}
          className="w-16 h-16 rounded-xl bg-card/50 backdrop-blur-sm border border-primary/30 
            flex items-center justify-center text-primary transition-all
            active:scale-95 active:bg-primary/20 disabled:opacity-50
            shadow-[0_0_15px_var(--primary)]"
          aria-label="Move right"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>

      {/* Down button */}
      <button
        onTouchStart={() => handleTouch("DOWN")}
        onClick={() => handleTouch("DOWN")}
        disabled={disabled}
        className="w-16 h-16 rounded-xl bg-card/50 backdrop-blur-sm border border-primary/30 
          flex items-center justify-center text-primary transition-all
          active:scale-95 active:bg-primary/20 disabled:opacity-50
          shadow-[0_0_15px_var(--primary)]"
        aria-label="Move down"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </div>
  )
}
