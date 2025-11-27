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

  const buttonClass = `
    w-14 h-14 border border-white/20 bg-black/50 backdrop-blur-sm
    flex items-center justify-center text-white/70 transition-all
    active:scale-95 active:bg-white/10 active:text-white disabled:opacity-30
    hover:border-white/40
  `

  return (
    <div className="md:hidden flex flex-col items-center gap-1 mt-6">
      {/* Up button */}
      <button
        onTouchStart={() => handleTouch("UP")}
        onClick={() => handleTouch("UP")}
        disabled={disabled}
        className={buttonClass}
        aria-label="Move up"
      >
        <ChevronUp className="w-6 h-6" />
      </button>

      {/* Middle row */}
      <div className="flex gap-1">
        <button
          onTouchStart={() => handleTouch("LEFT")}
          onClick={() => handleTouch("LEFT")}
          disabled={disabled}
          className={buttonClass}
          aria-label="Move left"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="w-14 h-14 border border-white/10 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-white/20" />
        </div>
        <button
          onTouchStart={() => handleTouch("RIGHT")}
          onClick={() => handleTouch("RIGHT")}
          disabled={disabled}
          className={buttonClass}
          aria-label="Move right"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Down button */}
      <button
        onTouchStart={() => handleTouch("DOWN")}
        onClick={() => handleTouch("DOWN")}
        disabled={disabled}
        className={buttonClass}
        aria-label="Move down"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </div>
  )
}
