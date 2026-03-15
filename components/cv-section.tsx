"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Download, Languages, GraduationCap, Briefcase, Heart, Monitor, ChefHat } from "lucide-react"

const cvData = {
  languages: [
    { name: "Arabisch", level: "Muttersprache" },
    { name: "Englisch", level: "Fortgeschritten (B2)" },
    { name: "Deutsch", level: "Selbstständig (B1)" },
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
  experience: [
    {
      title: "Ausbildung Koch",
      company: "LUMEN AOXOMOXOA Caféhaus Betriebs GmbH",
      location: "Wiesbaden",
      period: "10/2025 – heute",
      description: "Effiziente Planung und Koordination der Zubereitungszeiten, kreative Anrichtung der Gerichte, Bestellung und Qualitätskontrolle der Zutaten.",
    },
    {
      title: "Ausbildung als Koch",
      company: "Restaurant Fränkischer Hof",
      location: "Marktbreit",
      period: "06/2025 – 08/2025",
      description: "Planung der Zubereitungszeiten, kreative Anrichtung, Qualitätskontrolle der Lebensmittel.",
    },
    {
      title: "Praktikant im Hotel",
      company: "Hotel Oasis Tafilalet",
      location: "Marokko",
      period: "01/2025 – 03/2025",
      description: "Hotelpraktikum mit Fokus auf Gastronomie und Service.",
    },
    {
      title: "Techniker Kochkunst",
      company: "Spezialisiertes Institut für Hotel- und Tourismus Technologie",
      location: "Marokko",
      period: "01/2022 – 12/2023",
      description: "2-jährige Ausbildung als Techniker, Fachrichtung Kochkunst.",
    },
  ],
  education: [
    {
      degree: "Weiterbildung: Mathematik, Informatik, Kochen",
      institution: "Louise-Schroeder-Schule, Wiesbaden",
      year: "seit 10/2025",
    },
    {
      degree: "Diplom: Kochkunst",
      institution: "Spezialisiertes Institut für Hotel- und Tourismus Technologie",
      year: "2022 – 2023",
    },
    {
      degree: "Diplom: Küchenhilfe",
      institution: "Spezialisiertes Institut für Hotel- und Tourismus Technologie",
      year: "2020 – 2021",
    },
    {
      degree: "Abitur: Wirtschaftswissenschaften",
      institution: "El Mansour-Dhabi Städtisches-Gymnasium",
      year: "2017 – 2018",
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

        {/* Work Experience */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <ChefHat className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-serif text-xl font-bold text-foreground">Berufserfahrung</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {cvData.experience.map((exp, index) => (
              <motion.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="p-5 rounded-2xl border border-border bg-card/50 backdrop-blur-sm hover:border-accent/30 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-foreground">{exp.title}</h4>
                  <span className="text-xs text-accent bg-accent/10 px-2 py-1 rounded-full whitespace-nowrap ml-2">{exp.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{exp.company}, {exp.location}</p>
                <p className="text-sm text-muted-foreground/80 leading-relaxed">{exp.description}</p>
              </motion.div>
            ))}
          </div>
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
