"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowUpRight, Boxes, Search, Cog } from "lucide-react"

const projects = [
  {
    icon: Boxes,
    title: "Omega DAO",
    category: "Konzept",
    description:
      "Ein theoretisches Framework für eine dezentrale autonome Organisation, die demokratische Prinzipien mit technologischer Effizienz verbindet.",
    tags: ["Blockchain", "Governance", "DAO"],
    status: "In Entwicklung",
  },
  {
    icon: Search,
    title: "Governance Research",
    category: "Forschung",
    description:
      "Systematische Analyse bestehender Governance-Systeme weltweit – von traditionellen Regierungsformen bis zu modernen digitalen Strukturen.",
    tags: ["Analyse", "Institutionen", "Vergleich"],
    status: "Laufend",
  },
  {
    icon: Cog,
    title: "Future Systems",
    category: "Innovation",
    description:
      "Entwicklung von Prototypen für technologiegestützte Koordinationssysteme, die Transparenz und Partizipation fördern.",
    tags: ["Prototyping", "Technologie", "Innovation"],
    status: "Konzept",
  },
]

export function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-accent text-sm uppercase tracking-widest font-medium">
              Projekte
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4">
              Aktuelle Arbeiten
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Eine Auswahl meiner laufenden Projekte und Forschungsarbeiten im Bereich Governance und Technologie.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative h-full p-8 rounded-3xl border border-border bg-card/50 backdrop-blur-sm hover:border-accent/30 transition-all duration-500 flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center">
                    <project.icon className="w-7 h-7 text-accent" />
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 45 }}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ArrowUpRight className="w-5 h-5 text-foreground" />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <span className="text-xs text-accent uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-foreground mt-2 mb-4 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Footer */}
                <div className="pt-6 border-t border-border/50">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs rounded-full bg-secondary text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-accent">{project.status}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
