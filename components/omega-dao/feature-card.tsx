"use client"

import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"
import Link from "next/link"

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  href?: string
  color?: "cyan" | "violet" | "emerald" | "amber"
  index?: number
}

const colorMap = {
  cyan: {
    bg: "from-cyan-500/10 to-cyan-500/5",
    border: "border-cyan-500/20 hover:border-cyan-500/40",
    icon: "bg-cyan-500/10 text-cyan-400",
    text: "text-cyan-400",
  },
  violet: {
    bg: "from-violet-500/10 to-violet-500/5",
    border: "border-violet-500/20 hover:border-violet-500/40",
    icon: "bg-violet-500/10 text-violet-400",
    text: "text-violet-400",
  },
  emerald: {
    bg: "from-emerald-500/10 to-emerald-500/5",
    border: "border-emerald-500/20 hover:border-emerald-500/40",
    icon: "bg-emerald-500/10 text-emerald-400",
    text: "text-emerald-400",
  },
  amber: {
    bg: "from-amber-500/10 to-amber-500/5",
    border: "border-amber-500/20 hover:border-amber-500/40",
    icon: "bg-amber-500/10 text-amber-400",
    text: "text-amber-400",
  },
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  href,
  color = "cyan",
  index = 0,
}: FeatureCardProps) {
  const colors = colorMap[color]

  const content = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className={`relative overflow-hidden rounded-2xl border ${colors.border} bg-gradient-to-br ${colors.bg} p-6 transition-all duration-300 group cursor-pointer`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className={`w-12 h-12 rounded-xl ${colors.icon} flex items-center justify-center mb-4`}>
        <Icon className="w-6 h-6" />
      </div>
      
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
      
      {href && (
        <div className={`mt-4 ${colors.text} text-sm font-mono flex items-center gap-2 group-hover:gap-3 transition-all`}>
          <span>Mehr erfahren</span>
          <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
        </div>
      )}
    </motion.div>
  )

  if (href) {
    return <Link href={href}>{content}</Link>
  }

  return content
}
