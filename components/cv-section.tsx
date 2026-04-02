"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Download, Languages, GraduationCap, Briefcase, Code2, Monitor, ChefHat, ArrowUpRight } from "lucide-react"

const cvData = {
  languages: [
    { name: "Arabisch", level: "Muttersprache", percent: 100 },
    { name: "Deutsch", level: "Selbstständig (B1)", percent: 70 },
    { name: "Französisch", level: "Grundkenntnisse (B1)", percent: 70 },
    { name: "Englisch", level: "Grundkenntnisse (A2)", percent: 40 },
  ],
  itSkills: [
    "Grundkenntnisse IT & Computertechnik",
    "Analytisches Denken",
    "Problemlösungsfähigkeit",
    "Strukturierte Arbeitsweise",
    "Schnelle Auffassungsgabe",
    "Lernbereitschaft",
  ],
  softSkills: [
    "Teamfähigkeit",
    "Zuverlässigkeit",
    "Selbstständigkeit",
    "Kommunikationsfähigkeit",
    "Organisationstalent",
    "Verantwortungsbewusstsein",
  ],
  experience: [
    {
      title: "Ausbildung Koch",
      company: "LUMEN AOXOMOXOA Caféhaus Betriebs GmbH",
      location: "Wiesbaden, Hessen",
      period: "10/2025 – heute",
      tags: ["Aktiv", "Gastronomie"],
      description: "Effiziente Planung und Koordination der Zubereitungszeiten. Kreative Anrichtung der Gerichte. Bestellung, Auswahl und Qualitätskontrolle der Zutaten.",
    },
    {
      title: "Ausbildung Koch",
      company: "Restaurant Fränkischer Hof",
      location: "Marktbreit",
      period: "06/2025 – 08/2025",
      duration: "3 Monate",
      tags: ["Gastronomie"],
      description: "Planung der Zubereitungszeiten, kreative Anrichtung, Qualitätskontrolle der Lebensmittel und Zutaten.",
    },
    {
      title: "Praktikant im Hotel",
      company: "Hotel Oasis Tafilalet",
      location: "Marokko",
      period: "01/2025 – 03/2025",
      duration: "3 Monate",
      tags: ["Hospitality"],
      description: "Dreimonatiges Praktikum mit Fokus auf Gastronomie und Hotelservice.",
    },
    {
      title: "Techniker Kochkunst",
      company: "Spezialisiertes Institut für Hotel- und Tourismus Technologie",
      location: "Marokko",
      period: "07/2023 – 07/2024",
      duration: "1 Jahr",
      tags: ["Ausbildung"],
      description: "Ausbildung als Techniker, Fachrichtung Kochkunst.",
    },
    {
      title: "Praktikant als Koch",
      company: "Hotel Dalia",
      location: "Marokko",
      period: "07/2023",
      duration: "1 Monat",
      tags: ["Praktikum"],
      description: "Praktikum in der Hotelküche mit Fokus auf Kochkunst und Gastronomie.",
    },
    {
      title: "Praktikant Hotelküche",
      company: "Hotel IBIS",
      location: "Marokko",
      period: "06/2022 – 08/2022",
      duration: "2 Monate",
      tags: ["Praktikum"],
      description: "Mithilfe bei Buffet und Speisenvorbereitung, Zubereitung einfacher Gerichte, Einhaltung von Hygienestandards.",
    },
  ],
  education: [
    {
      degree: "Weiterbildung: Mathematik, Informatik und Kochen",
      institution: "Louise-Schroeder-Schule",
      location: "Wiesbaden, HE",
      year: "seit 10/2025",
      highlight: true,
    },
    {
      degree: "Diplom: Kochkunst",
      institution: "Spezialisiertes Institut für Hotel- und Tourismus Technologie",
      location: "Marokko",
      year: "07/2022 – 07/2023",
    },
    {
      degree: "Diplom: Küchenhilfe",
      institution: "Spezialisiertes Institut für Hotel- und Tourismus Technologie",
      location: "Marokko",
      year: "09/2020 – 07/2021",
    },
    {
      degree: "Abitur: Wirtschaftswissenschaften",
      institution: "El Mansour-Dhabi Städtisches-Gymnasium",
      location: "Marokko",
      year: "09/2016 – 07/2018",
    },
  ],
}

export function CVSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="cv" className="py-32 px-6 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="text-accent text-sm uppercase tracking-widest font-mono">
                Profil
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4">
                Erfahrung & Qualifikationen
              </h2>
            </div>
            <motion.a
              href="/documents/lebenslauf-amine-radi.pdf"
              download="Lebenslauf-Amine-Radi.pdf"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium transition-all hover:bg-accent/90 w-fit"
            >
              <Download size={18} />
              Lebenslauf (PDF)
            </motion.a>
          </div>
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Experience Timeline */}
          <div className="lg:col-span-2 space-y-8">
            {/* Experience Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <ChefHat className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground">Berufserfahrung</h3>
              </div>
              
              <div className="space-y-4">
                {cvData.experience.map((exp, index) => (
                  <motion.div
                    key={exp.title + exp.company}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    className="group relative pl-6 pb-6 border-l-2 border-border last:pb-0 hover:border-accent/50 transition-colors"
                  >
                    {/* Timeline dot */}
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-border group-hover:border-accent group-hover:bg-accent/20 transition-colors" />
                    
                    <div className="bg-card/50 rounded-xl p-5 border border-border/50 group-hover:border-accent/30 transition-colors">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <h4 className="font-medium text-foreground">{exp.title}</h4>
                        <span className="text-xs text-accent bg-accent/10 px-2 py-1 rounded-md font-mono">{exp.period}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{exp.company} <span className="text-accent">·</span> {exp.location}</p>
                      <p className="text-sm text-muted-foreground/80 leading-relaxed">{exp.description}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {exp.tags.map((tag) => (
                          <span key={tag} className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Education Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground">Bildung</h3>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {cvData.education.map((edu, index) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className={`p-5 rounded-xl border ${edu.highlight ? 'border-accent/50 bg-accent/5' : 'border-border bg-card/30'} hover:border-accent/50 transition-colors`}
                  >
                    <p className="font-medium text-foreground mb-1">{edu.degree}</p>
                    <p className="text-sm text-muted-foreground">{edu.institution}</p>
                    <p className="text-xs text-accent mt-2 font-mono">{edu.year}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Skills */}
          <div className="space-y-6">
            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-6 rounded-2xl border border-border bg-card/30 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Languages className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground">Sprachen</h3>
              </div>
              <div className="space-y-4">
                {cvData.languages.map((lang, index) => (
                  <motion.div
                    key={lang.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-foreground font-medium">{lang.name}</span>
                      <span className="text-xs text-muted-foreground">{lang.level}</span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${lang.percent}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        className="h-full bg-accent rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* IT Skills */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-6 rounded-2xl border border-border bg-card/30 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground">IT & Analytik</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cvData.itSkills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                    className="px-3 py-1.5 text-sm rounded-lg bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Soft Skills */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 rounded-2xl border border-border bg-card/30 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground">Soft Skills</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cvData.softSkills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
                    className="px-3 py-1.5 text-sm rounded-lg bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
