"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, Clock } from "lucide-react"

const ideas = [
  {
    title: "Die Zukunft dezentraler Governance",
    excerpt:
      "Ein Essay über die Möglichkeiten und Grenzen dezentraler Entscheidungsfindung in modernen Gesellschaften.",
    date: "2024",
    readTime: "8 Min. Lesezeit",
    category: "Governance",
  },
  {
    title: "Warum Institutionen wichtiger sind als je zuvor",
    excerpt:
      "Gedanken zur Bedeutung stabiler Institutionen in einer Welt des schnellen Wandels und der Unsicherheit.",
    date: "2024",
    readTime: "5 Min. Lesezeit",
    category: "Institutionen",
  },
  {
    title: "Technologie als Enabler für Bürgerbeteiligung",
    excerpt:
      "Wie digitale Werkzeuge die Partizipation in demokratischen Prozessen revolutionieren können.",
    date: "2023",
    readTime: "6 Min. Lesezeit",
    category: "Technologie",
  },
]

export function IdeasSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="ideas" className="py-32 px-6 relative">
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
              Ideen & Essays
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4">
              Gedanken & Analysen
            </h2>
          </div>
          <motion.a
            href="#"
            whileHover={{ x: 5 }}
            className="inline-flex items-center gap-2 text-accent hover:text-foreground transition-colors"
          >
            Alle Beiträge ansehen
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>

        {/* Ideas List */}
        <div className="space-y-6">
          {ideas.map((idea, index) => (
            <motion.article
              key={idea.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group"
            >
              <a href="#" className="block">
                <div className="p-8 rounded-2xl border border-border bg-card/30 hover:bg-card/60 hover:border-accent/30 transition-all duration-500">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                    {/* Meta */}
                    <div className="flex items-center gap-4 lg:w-48 shrink-0">
                      <span className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent">
                        {idea.category}
                      </span>
                      <span className="text-sm text-muted-foreground">{idea.date}</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground group-hover:text-accent transition-colors mb-2">
                        {idea.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {idea.excerpt}
                      </p>
                    </div>

                    {/* Read Time & Arrow */}
                    <div className="flex items-center gap-6 lg:shrink-0">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock size={14} />
                        {idea.readTime}
                      </div>
                      <motion.div
                        initial={{ x: 0 }}
                        whileHover={{ x: 5 }}
                        className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-all"
                      >
                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
