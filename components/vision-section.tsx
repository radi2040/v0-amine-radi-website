"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Zap, Network, Lightbulb, Target } from "lucide-react"

const visionItems = [
  {
    icon: Zap,
    title: "Verwaltung verstehen",
    description:
      "Mein Ziel ist es, ein tiefes Verständnis für die Funktionsweise öffentlicher Verwaltungen zu entwickeln und zu verstehen, wie staatliche Prozesse organisiert werden.",
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: Network,
    title: "Institutionelle Strukturen",
    description:
      "Wie sind Behörden und öffentliche Einrichtungen aufgebaut? Ich interessiere mich für die organisatorischen Grundlagen, die unsere Gesellschaft zusammenhalten.",
    color: "from-muted/30 to-muted/10",
  },
  {
    icon: Lightbulb,
    title: "Moderne Verwaltung",
    description:
      "Die Digitalisierung verändert auch die öffentliche Verwaltung. Ich möchte verstehen, wie moderne Technologien Verwaltungsprozesse unterstützen können.",
    color: "from-accent/15 to-accent/5",
  },
  {
    icon: Target,
    title: "Praxiserfahrung sammeln",
    description:
      "Eine Ausbildung in der öffentlichen Verwaltung bietet mir die Möglichkeit, theoretisches Interesse mit praktischer Erfahrung zu verbinden.",
    color: "from-muted/25 to-muted/5",
  },
]

export function VisionSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="vision" className="py-32 px-6 relative">
      {/* Section Divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-accent text-sm uppercase tracking-widest font-medium">
            Ziele
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
            Meine Interessen und Ziele
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Was mich an der öffentlichen Verwaltung fasziniert und 
            welche Kenntnisse ich mir langfristig aneignen möchte.
          </p>
        </motion.div>

        {/* Vision Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {visionItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-3xl transition-all duration-500 group-hover:scale-[1.02]`} />
              <div className="relative p-8 md:p-10 rounded-3xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-accent/30 transition-all duration-500">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 flex justify-center"
        >
          <div className="flex items-center gap-4 text-muted-foreground">
            <div className="w-16 h-px bg-border" />
            <span className="text-xs uppercase tracking-widest">Weiterdenken</span>
            <div className="w-16 h-px bg-border" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
