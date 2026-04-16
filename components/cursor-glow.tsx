"use client"

import { useEffect, useState } from "react"

interface Particle {
  id: number
  x: number
  y: number
  opacity: number
}

export function CursorGlow() {
  const [particles, setParticles] = useState<Particle[]>([])
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let particleId = 0
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
      
      // Create new particle
      const newParticle: Particle = {
        id: particleId++,
        x: e.clientX + (Math.random() - 0.5) * 20,
        y: e.clientY + (Math.random() - 0.5) * 20,
        opacity: 1,
      }
      
      setParticles(prev => [...prev.slice(-15), newParticle])
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Fade out particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => 
        prev
          .map(p => ({ ...p, opacity: p.opacity - 0.1 }))
          .filter(p => p.opacity > 0)
      )
    }, 50)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* Main cursor glow */}
      <div
        className="pointer-events-none fixed z-50 hidden lg:block"
        style={{
          left: mousePos.x - 150,
          top: mousePos.y - 150,
          width: 300,
          height: 300,
          background: "radial-gradient(circle, rgba(207,163,74,0.15) 0%, transparent 70%)",
          transition: "left 0.1s ease-out, top 0.1s ease-out",
        }}
      />
      
      {/* Particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="pointer-events-none fixed z-50 h-2 w-2 rounded-full hidden lg:block"
          style={{
            left: particle.x - 4,
            top: particle.y - 4,
            opacity: particle.opacity,
            background: "radial-gradient(circle, #CFA34A 0%, transparent 100%)",
            boxShadow: "0 0 10px #CFA34A",
          }}
        />
      ))}
    </>
  )
}
