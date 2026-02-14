'use client'

import { motion } from 'framer-motion'

export default function MovingXLogo() {
  const xVariants = {
    animate: {
      x: [0, -5, 5, -3, 3, 0],
      y: [0, -3, 3, -5, 5, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <motion.div
      className="relative inline-block"
      variants={xVariants}
      animate="animate"
    >
      <motion.span
        className="text-2xl font-bold text-gray-900"
        style={{
          display: 'inline-block',
        }}
      >
        X
      </motion.span>
      <motion.span
        className="text-xl font-bold text-gray-700 absolute -top-1 -right-2"
        style={{
          display: 'inline-block',
        }}
        animate={{
          x: [0, 2, -2, 1, -1, 0],
          y: [0, -1, 1, -2, 2, 0],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.2
        }}
      >
        X
      </motion.span>
      <motion.span
        className="text-lg font-bold text-gray-600 absolute -top-2 -right-4"
        style={{
          display: 'inline-block',
        }}
        animate={{
          x: [0, 3, -3, 2, -2, 0],
          y: [0, -2, 2, -3, 3, 0],
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.4
        }}
      >
        X
      </motion.span>
    </motion.div>
  )
}
