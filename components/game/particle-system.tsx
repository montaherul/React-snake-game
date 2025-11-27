"use client"

interface Particle {
  id: number
  x: number
  y: number
  color: string
}

interface ParticleSystemProps {
  particles: Particle[]
}

export default function ParticleSystem({ particles }: ParticleSystemProps) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-1.5 h-1.5 rounded-full animate-[particle-float_1.2s_ease-out_forwards]"
          style={{
            left: particle.x,
            top: particle.y,
            backgroundColor: particle.color,
            boxShadow: `0 0 8px ${particle.color}, 0 0 16px ${particle.color}`,
          }}
        />
      ))}
    </div>
  )
}
