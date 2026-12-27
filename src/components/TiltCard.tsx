import React, { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'

interface TiltCardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export function TiltCard({ children, className = '', onClick }: TiltCardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const spotX = useMotionValue(50)
  const spotY = useMotionValue(50)
  const spotOpacity = useMotionValue(0)

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24, mass: 0.5 })
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24, mass: 0.5 })
  const smoothSpotOpacity = useSpring(spotOpacity, { stiffness: 220, damping: 26 })

  const spotlightBg = useMotionTemplate`radial-gradient(340px circle at ${spotX}% ${spotY}%, rgba(217, 119, 54, 0.14), transparent 70%)`

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapperRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = Math.min(100, Math.max(0, (x / rect.width) * 100))
    const py = Math.min(100, Math.max(0, (y / rect.height) * 100))

    rawRotateY.set(((x - rect.width / 2) / rect.width) * 7)
    rawRotateX.set(-((y - rect.height / 2) / rect.height) * 7)
    spotX.set(px)
    spotY.set(py)
    spotOpacity.set(1)
  }

  const handleLeave = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
    spotOpacity.set(0)
  }

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: '1000px' }}
      className="h-full"
    >
      <motion.div
        onClick={onClick}
        whileTap={onClick ? { scale: 0.985 } : undefined}
        style={{
          rotateX,
          rotateY,
          willChange: 'transform',
        }}
        className={`relative h-full overflow-hidden rounded-2xl hairline-card transition-colors duration-200 ${className}`}
      >
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: smoothSpotOpacity,
            background: spotlightBg,
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  )
}
