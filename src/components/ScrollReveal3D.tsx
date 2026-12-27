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
    offset: ['start 92%', 'start 42%'],
  })

  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.4 })

  const opacity = useTransform(smooth, [0, 1], [0.15, 1])
  const y = useTransform(smooth, [0, 1], [direction === 'up' ? 42 : 16, 0])
  const x = useTransform(
    smooth,
    [0, 1],
    [direction === 'left' ? -28 : direction === 'right' ? 28 : 0, 0],
  )
  const rotateX = useTransform(smooth, [0, 1], [9, 0])
  const scale = useTransform(smooth, [0, 1], [0.96, 1])

  return (
    <div ref={ref} style={{ perspective: '1100px' }} className={className}>
      <motion.div
        style={{
          opacity,
          y,
          x,
          rotateX,
          scale,
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}
