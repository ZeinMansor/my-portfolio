"use client"

import { motion } from "framer-motion"

export function HexagonPattern() {
  const hexagons = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 40 + 20,
    delay: Math.random() * 2,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden opacity-10">
      {hexagons.map((hex) => (
        <motion.div
          key={hex.id}
          className="absolute"
          style={{
            left: `${hex.x}%`,
            top: `${hex.y}%`,
            width: `${hex.size}px`,
            height: `${hex.size}px`,
          }}
          initial={{ opacity: 0, rotate: 0 }}
          animate={{
            opacity: [0, 0.3, 0],
            rotate: 360,
          }}
          transition={{
            duration: 8,
            delay: hex.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full fill-primary">
            <polygon points="50,5 85,25 85,75 50,95 15,75 15,25" />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}
