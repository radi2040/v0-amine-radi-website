"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Quote, ArrowRight, CheckCircle2 } from "lucide-react"

const motivationPoints = [
  "Schnelle Auffassungsgabe und hohe Lernbereitschaft",
  "Strukturierte und selbstständige Arbeitsweise",
  "Analytisches Denken und Problemlösungsfähigkeit",
  "Mehrsprachigkeit: Arabisch, Deutsch, Englisch, Französisch",
  "Zuverlässigkeit und Teamfähigkeit",
  "Bereitschaft, Neues zu lernen und mich weiterzuentwickeln",
]

export function MotivationSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="motivation" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[150px]"
        />
      </div>

      <div ref={ref} className="max-w-6xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Quote */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <Quote className="w-20 h-20 text-accent/20 mb-6" />
              
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-8">
                Ich möchte verstehen, wie <span className="text-accent">IT-Systeme</span> die Welt 
                effizienter und vernetzter machen.
              </h2>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-1 w-24 bg-accent rounded-full origin-left"
              />
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Mein Interesse an der <span className="text-foreground font-medium">Informationstechnologie</span> ist 
                durch die Frage gewachsen, wie digitale Systeme entwickelt und optimiert werden, um den 
                Alltag von Menschen und Unternehmen effizienter zu gestalten.
              </p>
              <p>
                Eine <span className="text-accent">Ausbildung im IT-Bereich</span> bietet mir die ideale Möglichkeit, 
                mein theoretisches Interesse mit praktischer Erfahrung zu verbinden und 
                langfristig einen positiven Beitrag zur Entwicklung moderner IT-Lösungen zu leisten.
              </p>
            </div>

            {/* What I Bring */}
            <div className="pt-4">
              <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-6 font-mono flex items-center gap-3">
                <span className="w-8 h-px bg-accent" />
                Was ich mitbringe
              </h3>
              <div className="grid gap-3">
                {motivationPoints.map((point, index) => (
                  <motion.div
                    key={point}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-3 group"
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-foreground group-hover:text-accent transition-colors">{point}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 text-accent hover:gap-4 transition-all font-medium group"
            >
              Kontaktieren Sie mich
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
