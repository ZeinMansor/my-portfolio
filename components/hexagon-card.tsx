"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface HexagonCardProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function HexagonCard({ children, className = "", delay = 0 }: HexagonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5 }}
      className={`relative group ${className}`}
    >
      <div className="relative bg-card border border-border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:bg-accent/10">
        <div className="absolute -top-2 -right-2 w-6 h-6 opacity-20 group-hover:opacity-40 transition-opacity">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-accent">
            <polygon points="50,5 85,25 85,75 50,95 15,75 15,25" />
          </svg>
        </div>
        {children}
      </div>
    </motion.div>
  )
}
