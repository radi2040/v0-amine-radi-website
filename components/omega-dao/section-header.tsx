"use client"

import { motion } from "framer-motion"

interface SectionHeaderProps {
  label: string
  title: string
  highlight?: string
  description?: string
}

export function SectionHeader({ label, title, highlight, description }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-6">
        {label}
      </span>
      <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
        {title}{" "}
        {highlight && <span className="text-cyan-400">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  )
}
