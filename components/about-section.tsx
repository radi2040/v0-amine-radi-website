"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Cpu, Code2, Database, Globe, Lightbulb, Users } from "lucide-react"

const skills = [
  {
    icon: Cpu,
    title: "IT-Systeme",
    description: "Grundkenntnisse in Computertechnik und Hardware",
  },
  {
    icon: Code2,
    title: "Software",
    description: "Interesse an Softwareentwicklung und Programmierung",
  },
  {
    icon: Database,
    title: "Digitale Prozesse",
    description: "Optimierung und Automatisierung von Abläufen",
  },
  {
    icon: Globe,
    title: "Mehrsprachig",
    description: "Arabisch, Deutsch, Englisch & Französisch",
  },
  {
    icon: Lightbulb,
    title: "Analytisches Denken",
    description: "Strukturierte Problemlösungsfähigkeit",
  },
  {
    icon: Users,
    title: "Teamfähigkeit",
    description: "Zuverlässige Zusammenarbeit im Team",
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
        <motion.div
          animate={{ opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px]"
        />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Photo & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative lg:sticky lg:top-32"
          >
            <div className="relative">
              {/* Photo Container */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-secondary group">
                <img
                  src="/images/amine-radi.jpeg"
                  alt="Amine Radi"
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                {/* Decorative border */}
                <div className="absolute inset-3 border border-accent/20 rounded-xl pointer-events-none" />
                
                {/* Info overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  >
                    <p className="text-accent text-xs uppercase tracking-widest font-mono mb-1">Status</p>
                    <p className="text-foreground font-medium">Offen für IT-Ausbildung</p>
                  </motion.div>
                </div>
              </div>

              {/* Floating Stats Cards */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl p-5 shadow-xl glow-accent"
              >
                <p className="text-4xl font-serif font-bold text-accent">4</p>
                <p className="text-sm text-muted-foreground">Sprachen</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -20 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -top-4 -left-4 bg-card border border-border rounded-xl p-4 shadow-xl"
              >
                <p className="text-xs text-muted-foreground mb-1">Geboren</p>
                <p className="text-lg font-bold text-foreground">09.12.1997</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <span className="text-accent text-sm uppercase tracking-widest font-mono">
                Über mich
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
                Motiviert. <span className="text-accent">Lernbereit.</span><br />
                Zukunftsorientiert.
              </h2>
            </div>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Ich bin eine <span className="text-foreground font-medium">motivierte und zuverlässige Person</span> mit 
                großem Interesse an der Informationstechnologie. Besonders fasziniert mich, wie 
                <span className="text-accent"> IT-Systeme, Software und digitale Prozesse</span> entwickelt, 
                vernetzt und optimiert werden.
              </p>
              <p>
                Durch meine <span className="text-foreground font-medium">strukturierte Arbeitsweise</span>, 
                meine Lernbereitschaft und meine Mehrsprachigkeit kann ich mich schnell in neue 
                technische Themen und Technologien einarbeiten.
              </p>
              <p>
                Mein Ziel ist es, im Rahmen einer <span className="text-accent">Ausbildung im IT-Bereich</span> praktische 
                Erfahrungen zu sammeln und langfristig einen positiven Beitrag zur Entwicklung 
                moderner, effizienter und zukunftsorientierter IT-Lösungen zu leisten.
              </p>
            </div>

            {/* Skills Grid */}
            <div className="pt-8">
              <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-6 font-mono flex items-center gap-3">
                <span className="w-8 h-px bg-accent" />
                Kompetenzen
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="group p-4 rounded-xl bg-secondary/30 border border-border/50 hover:border-accent/50 hover:bg-secondary/50 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                        <skill.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground mb-1">{skill.title}</h4>
                        <p className="text-sm text-muted-foreground">{skill.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
