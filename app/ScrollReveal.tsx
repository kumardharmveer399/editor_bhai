
'use client'

import type { ReactNode, CSSProperties } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export type RevealDirection =
  | 'up'
  | 'down'
  | 'left'
  | 'right'
  | 'scale'
  | 'inward'

type ScrollRevealProps = {
  children: ReactNode
  className?: string
  style?: CSSProperties
  direction?: RevealDirection
  delay?: number
  duration?: number
  amount?: number
  once?: boolean
}

const hiddenStates = {
  up: { opacity: 0, y: 55 },
  down: { opacity: 0, y: -55 },
  left: { opacity: 0, x: -65 },
  right: { opacity: 0, x: 65 },
  scale: { opacity: 0, scale: 0.84, y: 22 },
  inward: { opacity: 0, scale: 0.78, y: 30 },
}

export default function ScrollReveal({
  children,
  className,
  style,
  direction = 'up',
  delay = 0,
  duration = 1.5,
  amount = 0.15,
  once = false,
}: ScrollRevealProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      style={style}
      initial={reduceMotion ? false : hiddenStates[direction]}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: once || Boolean(reduceMotion),
        amount,
      }}
      transition={{
        duration: reduceMotion ? 0 : duration,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
