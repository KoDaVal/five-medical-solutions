/**
 * Adaptado de cult-ui (MIT) — bg-animated-gradient.
 * Cambios: respeta "reducir movimiento" y pinta el primer degradado como estado inicial.
 */
"use client"

import React, { useEffect } from "react"
import { motion, useAnimation, useReducedMotion } from "motion/react"

interface GradientStop {
  color: string
  position: number
}

interface GradientType {
  stops: GradientStop[]
  centerX: number
  centerY: number
}

interface GradientAnimationProps {
  gradients: GradientType[]
  animationDuration: number
  className?: string
}

export const GradientAnimation: React.FC<GradientAnimationProps> = ({
  gradients,
  animationDuration,
  className = "",
}) => {
  const controls = useAnimation()
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    controls.start({
      background: gradients.map(
        (g) =>
          `radial-gradient(circle at ${g.centerX}% ${g.centerY}%, ${g.stops
            .map((s) => `${s.color} ${s.position}%`)
            .join(", ")})`
      ),
      transition: {
        duration: animationDuration,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "linear",
      },
    })
  }, [controls, gradients, animationDuration, reduce])

  return (
    <motion.div
      className={`absolute inset-0 h-full w-full ${className}`}
      animate={controls}
      style={{
        background: `radial-gradient(circle at ${gradients[0].centerX}% ${gradients[0].centerY}%, ${gradients[0].stops
          .map((st) => `${st.color} ${st.position}%`)
          .join(", ")})`,
      }}
    />
  )
}

export default React.memo(GradientAnimation)
