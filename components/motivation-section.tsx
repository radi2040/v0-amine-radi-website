"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Quote } from "lucide-react"

export function MotivationSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="motivation" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Background Gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px]" />
      </div>

      <div ref={ref} className="max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <Quote className="w-16 h-16 text-accent/30 mx-auto mb-8" />
          
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-8 text-balance">
            {'"'}Ich möchte verstehen, wie öffentliche Institutionen funktionieren und wie ich aktiv 
            zu einer gut organisierten Gesellschaft beitragen kann.{'"'}
          </h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Mein Interesse an der öffentlichen Verwaltung ist gewachsen durch die Frage, wie 
              Gesellschaften organisiert werden und wie staatliche Strukturen funktionieren. 
              Ich bin fasziniert davon, wie Verwaltungsprozesse gestaltet sind und wie sie 
              das Leben der Menschen positiv beeinflussen können.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Eine Ausbildung in der öffentlichen Verwaltung bietet mir die ideale Möglichkeit, 
              mein theoretisches Interesse mit praktischer Erfahrung zu verbinden. Ich bringe 
              Zuverlässigkeit, Lernbereitschaft und echtes Interesse an institutionellen Strukturen 
              mit. Meine Mehrsprachigkeit und mein analytisches Denken sehe ich als wertvolle 
              Eigenschaften für eine Tätigkeit in der Verwaltung.
            </p>
          </motion.div>

          {/* Decorative Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 h-px w-32 bg-accent mx-auto"
          />
        </motion.div>
      </div>
    </section>
  )
}
