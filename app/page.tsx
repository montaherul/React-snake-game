import SnakeGame from "@/components/snake-game"

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 overflow-hidden relative">
      <div className="fixed inset-0 bg-[#000000]" />

      {/* Star field effect */}
      <div className="fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(100,150,255,0.03)_0%,transparent_70%)]" />
      </div>

      {/* Subtle grid overlay - technical/engineering feel */}
      <div className="fixed inset-0 grid-overlay opacity-50" />

      {/* Corner accents */}
      <div className="fixed top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-white/10" />
      <div className="fixed top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-white/10" />
      <div className="fixed bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-white/10" />
      <div className="fixed bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-white/10" />

      <SnakeGame />
    </main>
  )
}
