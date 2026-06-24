import React from 'react'
import { motion } from 'framer-motion'

const Scroll3DWrapper = ({ children, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`w-full overflow-visible ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default Scroll3DWrapper
