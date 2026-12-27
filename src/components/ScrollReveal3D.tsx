import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

interface ScrollReveal3DProps {
  children: React.ReactNode
  className?: string
  direction?: 'up' | 'left' | 'right'
}

export function ScrollReveal3D({ children, className = '', direction = 'up' }: ScrollReveal3DProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 94%', 'start 48%'],
  })

  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.35 })

  const opacity = useTransform(smooth, [0, 1], [0.2, 1])
  const y = useTransform(smooth, [0, 1], [direction === 'up' ? 36 : 14, 0])
  const x = useTransform(
    smooth,
    [0, 1],
    [direction === 'left' ? -24 : direction === 'right' ? 24 : 0, 0],
  )
  const scale = useTransform(smooth, [0, 1], [0.97, 1])

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{
          opacity,
          y,
          x,
          scale,
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}
