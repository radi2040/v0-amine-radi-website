"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Building2, Globe, Users, Cpu } from "lucide-react"

const interests = [
  {
    icon: Building2,
    title: "Öffentliche Verwaltung",
    description: "Interesse an den Strukturen und Prozessen staatlicher Institutionen",
  },
  {
    icon: Globe,
    title: "Governance-Systeme",
    description: "Verständnis für Entscheidungsprozesse und organisatorische Abläufe",
  },
  {
    icon: Users,
    title: "Gesellschaftliche Strukturen",
    description: "Wie Gemeinschaften organisiert und koordiniert werden",
  },
  {
    icon: Cpu,
    title: "Digitale Verwaltung",
    description: "Die Rolle moderner Technologien in der Verwaltung",
  },
]

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image/Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-secondary">
              {/* Abstract Visual */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="w-48 h-48 mx-auto mb-8 border border-border/50 rounded-full flex items-center justify-center"
                  >
                    <div className="w-32 h-32 border border-accent/50 rounded-full flex items-center justify-center">
                      <div className="w-16 h-16 bg-accent/20 rounded-full" />
                    </div>
                  </motion.div>
                  <p className="text-muted-foreground text-sm uppercase tracking-widest">
                    Bereit für Neues
                  </p>
                </div>
              </div>
              {/* Decorative Lines */}
              <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 500">
                <line x1="0" y1="100" x2="400" y2="100" stroke="currentColor" strokeWidth="1" />
                <line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="1" />
                <line x1="0" y1="300" x2="400" y2="300" stroke="currentColor" strokeWidth="1" />
                <line x1="0" y1="400" x2="400" y2="400" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-card border border-border rounded-2xl p-6 shadow-2xl"
            >
              <p className="text-4xl font-serif font-bold text-foreground">3</p>
              <p className="text-sm text-muted-foreground">Sprachen</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-accent text-sm uppercase tracking-widest font-medium">
              Über mich
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
              Interesse an Verwaltung und institutionellen Strukturen
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Mich fasziniert, wie öffentliche Institutionen funktionieren und wie Verwaltungsprozesse 
              gestaltet werden. Ich möchte verstehen, wie staatliche Strukturen aufgebaut sind und 
              wie sie effektiv zum Wohl der Gesellschaft beitragen können. Eine Ausbildung in der 
              öffentlichen Verwaltung sehe ich als idealen Einstieg, um dieses Verständnis praktisch 
              zu vertiefen.
            </p>

            {/* Interest Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {interests.map((interest, index) => (
                <motion.div
                  key={interest.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="group p-4 rounded-xl bg-secondary/30 border border-border/50 hover:border-accent/50 transition-all duration-300"
                >
                  <interest.icon className="w-6 h-6 text-accent mb-3" />
                  <h3 className="font-medium text-foreground mb-1">{interest.title}</h3>
                  <p className="text-sm text-muted-foreground">{interest.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
