'use client'

import { motion } from 'framer-motion'

export default function CellStainAnimation() {
  const cells = Array.from({ length: 20 }, (_, i) => i)

  return (
    <div className="relative w-full h-full overflow-hidden">
      {cells.map((cell) => (
        <motion.div
          key={cell}
          className="absolute rounded-full opacity-60"
          style={{
            width: Math.random() * 60 + 20,
            height: Math.random() * 60 + 20,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `radial-gradient(circle, 
              rgba(59, 130, 246, ${0.3 + Math.random() * 0.4}), 
              rgba(37, 99, 235, ${0.2 + Math.random() * 0.3}))`,
          }}
          animate={{
            x: [
              Math.random() * 100 - 50,
              Math.random() * 100 - 50,
              Math.random() * 100 - 50,
            ],
            y: [
              Math.random() * 100 - 50,
              Math.random() * 100 - 50,
              Math.random() * 100 - 50,
            ],
            scale: [1, 1.2 + Math.random() * 0.3, 1],
            opacity: [0.4, 0.7 + Math.random() * 0.2, 0.4],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
        />
      ))}
      
      {/* Staining effect overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-blue-600/20"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}
