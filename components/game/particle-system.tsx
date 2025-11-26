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
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-2 h-2 rounded-full animate-[particle-float_1s_ease-out_forwards]"
          style={{
            left: particle.x,
            top: particle.y,
            backgroundColor: particle.color,
            boxShadow: `0 0 10px ${particle.color}, 0 0 20px ${particle.color}`,
          }}
        />
      ))}
    </div>
  )
}
