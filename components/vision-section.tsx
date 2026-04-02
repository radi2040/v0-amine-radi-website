"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Zap, Network, Lightbulb, Target, Server, Shield } from "lucide-react"

const visionItems = [
  {
    icon: Server,
    title: "IT-Systeme verstehen",
    description:
      "Mein Ziel ist es, ein tiefes Verständnis für IT-Infrastrukturen zu entwickeln - von Hardware bis hin zu komplexen Netzwerkarchitekturen.",
    number: "01",
  },
  {
    icon: Network,
    title: "Software & Entwicklung",
    description:
      "Ich möchte lernen, wie Software konzipiert, entwickelt und implementiert wird. Die Logik hinter Programmierung fasziniert mich.",
    number: "02",
  },
  {
    icon: Lightbulb,
    title: "Digitale Prozesse",
    description:
      "Die Optimierung und Automatisierung von Geschäftsprozessen durch IT-Lösungen ist ein Bereich, in dem ich mich weiterentwickeln möchte.",
    number: "03",
  },
  {
    icon: Shield,
    title: "IT-Sicherheit",
    description:
      "In einer vernetzten Welt wird Cybersicherheit immer wichtiger. Ich interessiere mich für Datenschutz und sichere Systeme.",
    number: "04",
  },
]

export function VisionSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="vision" className="py-32 px-6 relative bg-secondary/20">
      {/* Section Divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px]" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-accent text-sm uppercase tracking-widest font-mono">
            Vision & Ziele
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
            Mein Weg in die <span className="text-accent">IT-Welt</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Was mich an der Informationstechnologie fasziniert und welche Kenntnisse 
            ich mir im Rahmen einer Ausbildung aneignen möchte.
          </p>
        </motion.div>

        {/* Vision Grid - Bento Style */}
        <div className="grid md:grid-cols-2 gap-6">
          {visionItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group relative"
            >
              <div className="relative p-8 md:p-10 rounded-2xl border border-border bg-card/30 backdrop-blur-sm hover:border-accent/50 hover:bg-card/50 transition-all duration-500 h-full">
                {/* Number Badge */}
                <span className="absolute top-6 right-6 text-5xl font-serif font-bold text-accent/10 group-hover:text-accent/20 transition-colors">
                  {item.number}
                </span>
                
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                    <item.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-4">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-6">
            Bereit, meine Leidenschaft für IT in die Praxis umzusetzen
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="w-16 h-px bg-border" />
            <span className="text-xs uppercase tracking-widest text-accent font-mono">Zukunft gestalten</span>
            <div className="w-16 h-px bg-border" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
