"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Download, Languages, GraduationCap, Briefcase, Heart, Monitor } from "lucide-react"

const cvData = {
  languages: [
    { name: "Arabisch", level: "Muttersprache" },
    { name: "Englisch", level: "Fortgeschritten (B1/B2)" },
    { name: "Deutsch", level: "Selbstständig (A2/B1)" },
    { name: "Französisch", level: "Grundkenntnisse (A2)" },
  ],
  skills: [
    "Organisationstalent",
    "Strukturierte Arbeitsweise",
    "Zuverlässigkeit & Loyalität",
    "Hohes Verantwortungsbewusstsein",
    "Teamfähigkeit",
    "Kommunikationsfähigkeit",
    "Analytisches Denken",
    "Sorgfalt & Genauigkeit",
  ],
  digitalSkills: [
    "Microsoft Office (Word, Excel, PowerPoint)",
    "E-Government & digitale Verwaltung",
    "Grundlagen Webentwicklung",
    "KI-gestützte Tools",
    "Dokumentenmanagement",
    "Digitale Kommunikation",
  ],
  education: [
    {
      degree: "Diplom: Kochkunst",
      institution: "Spezialisiertes Institut für Hotel- und Tourismus Technologie",
      year: "2022 – 2023",
    },
    {
      degree: "Abitur: Wirtschaftswissenschaften",
      institution: "El Mansour-Dhabi Städtisches-Gymnasium",
      year: "2017 – 2018",
    },
    {
      degree: "Weiterbildung",
      institution: "Louise-Schroeder-Schule, Wiesbaden",
      year: "seit 10/2025",
    },
  ],
  interests: [
    "Öffentliche Verwaltung & Behörden",
    "Digitale Transformation",
    "Bürgerservice & Gemeinwohl",
    "Moderne Verwaltungsorganisation",
  ],
}

export function CVSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="cv" className="py-32 px-6 relative bg-secondary/20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-accent text-sm uppercase tracking-widest font-medium">
            Profil
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            Fähigkeiten & Kompetenzen
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Ein Überblick über meine Sprachkenntnisse, Stärken und Interessen.
          </p>
          <motion.a
            href="/documents/lebenslauf-amine-radi.pdf"
            download="Lebenslauf-Amine-Radi.pdf"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background rounded-full font-medium transition-all hover:bg-foreground/90"
          >
            <Download size={18} />
            Lebenslauf herunterladen (PDF)
          </motion.a>
        </motion.div>

        {/* CV Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Languages className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground">Sprachen</h3>
            </div>
            <ul className="space-y-3">
              {cvData.languages.map((lang) => (
                <li key={lang.name} className="flex justify-between items-center">
                  <span className="text-foreground">{lang.name}</span>
                  <span className="text-xs text-muted-foreground">{lang.level}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground">Stärken</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {cvData.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm rounded-full bg-secondary text-muted-foreground hover:text-foreground hover:bg-accent/20 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Digital Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Monitor className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground">Digitale Kompetenz</h3>
            </div>
            <ul className="space-y-2">
              {cvData.digitalSkills.map((skill) => (
                <li key={skill} className="flex items-start gap-2">
                  <span className="text-accent mt-1.5 text-xs">&#9679;</span>
                  <span className="text-sm text-foreground">{skill}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground">Bildung</h3>
            </div>
            <ul className="space-y-4">
              {cvData.education.map((edu) => (
                <li key={edu.degree}>
                  <p className="text-foreground font-medium">{edu.degree}</p>
                  <p className="text-sm text-muted-foreground">{edu.institution}</p>
                  <p className="text-xs text-accent mt-1">{edu.year}</p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Interests */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Heart className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground">Interessen</h3>
            </div>
            <ul className="space-y-3">
              {cvData.interests.map((interest, index) => (
                <li key={interest} className="flex items-center gap-3">
                  <span className="text-accent text-sm font-mono">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-foreground">{interest}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
