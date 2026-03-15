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
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-secondary group">
              {/* Photo */}
              <img
                src="/images/amine-radi.jpeg"
                alt="Amine Radi"
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
              {/* Accent overlay on hover */}
              <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* Decorative frame */}
              <div className="absolute inset-4 border border-foreground/10 rounded-xl pointer-events-none" />
              {/* Bottom text */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-foreground/90 text-sm uppercase tracking-widest font-medium"
                >
                  Bereit für Neues
                </motion.p>
              </div>
              {/* Decorative corner accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-accent/50 rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-accent/50 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-accent/50 rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-accent/50 rounded-br-lg" />
            </div>
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-card border border-border rounded-2xl p-6 shadow-2xl"
            >
              <p className="text-4xl font-serif font-bold text-foreground">4</p>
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
