import SnakeGame from "@/components/snake-game"

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 overflow-hidden relative">
      {/* Animated background */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-card to-background" />
      <div className="fixed inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--primary)_0%,transparent_50%)] opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,var(--accent)_0%,transparent_40%)] opacity-15" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,var(--neon-cyan)_0%,transparent_40%)] opacity-15" />
      </div>

      {/* Grid overlay */}
      <div
        className="fixed inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      <SnakeGame />
    </main>
  )
}
