"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowUpRight, Code2, Database, Server, Layers } from "lucide-react"
import Link from "next/link"

export function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ opacity: [0.03, 0.08, 0.03] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[180px]"
        />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-accent text-sm uppercase tracking-widest font-mono">
            Technische Projekte
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            Projektkonzepte & <span className="text-accent">Anwendungsentwicklung</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Hier zeige ich mein technisches Denken durch strukturierte Projektkonzepte, 
            die meine Herangehensweise an Softwarearchitektur, Datenmodellierung und 
            Anwendungsentwicklung demonstrieren.
          </p>
        </motion.div>

        {/* Featured Project Card - Ankommen */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Link href="/projekte/ankommen" className="group block">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card/50 backdrop-blur-sm hover:border-accent/50 transition-all duration-500">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="p-8 md:p-10">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                  {/* Left Content */}
                  <div className="flex-1 space-y-6">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20">
                      <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                      <span className="text-xs text-accent font-mono uppercase tracking-wider">Technisches Konzept</span>
                    </div>

                    {/* Title */}
                    <div>
                      <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                        Ankommen
                      </h3>
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        Ein durchdachtes Projektkonzept für Anwendungsentwicklung mit Fokus auf 
                        Softwarearchitektur, API-Design, Datenmodellierung und strukturierte 
                        Verarbeitung von Dokumenten.
                      </p>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2">
                      {["React", "TypeScript", "Fastify", "PostgreSQL", "OCR", "API-Design"].map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 text-sm rounded-lg bg-secondary/50 text-muted-foreground border border-border/50 group-hover:border-accent/30 group-hover:text-foreground transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="pt-4">
                      <span className="inline-flex items-center gap-2 text-accent font-medium group-hover:gap-3 transition-all">
                        Technisches Konzept ansehen
                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </span>
                    </div>
                  </div>

                  {/* Right - Feature Icons */}
                  <div className="lg:w-80 grid grid-cols-2 gap-4">
                    {[
                      { icon: Layers, label: "Architektur", desc: "Schichtentrennung" },
                      { icon: Server, label: "Backend", desc: "Node.js + Fastify" },
                      { icon: Database, label: "Datenmodell", desc: "PostgreSQL" },
                      { icon: Code2, label: "Frontend", desc: "React + TypeScript" },
                    ].map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                        className="p-4 rounded-xl bg-secondary/30 border border-border/50 group-hover:border-accent/30 group-hover:bg-secondary/50 transition-all"
                      >
                        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors">
                          <item.icon className="w-5 h-5 text-accent" />
                        </div>
                        <p className="font-medium text-foreground text-sm">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom highlight bar */}
              <div className="h-1 bg-gradient-to-r from-accent/50 via-accent to-accent/50 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
          </Link>
        </motion.div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 p-6 rounded-xl bg-accent/5 border border-accent/20"
        >
          <p className="text-muted-foreground leading-relaxed">
            <span className="text-foreground font-medium">Hinweis:</span> Dieses Projekt ist ein 
            technisches Konzept, das meine Herangehensweise an Softwareentwicklung demonstriert. 
            Es zeigt, wie ich reale Probleme analysiere, Architekturen entwerfe und Lösungen 
            strukturiert dokumentiere - wichtige Fähigkeiten für eine Ausbildung als 
            <span className="text-accent"> Fachinformatiker Anwendungsentwicklung</span>.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
