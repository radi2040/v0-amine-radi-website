"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { 
  Layers, Vote, Brain, Globe, Cpu, Shield, 
  LayoutDashboard, FileText, Building2, Network,
  Sparkles, ChevronRight, ArrowRight, Lightbulb,
  Target, Users, BookOpen, Rocket, Map
} from "lucide-react"
import { OmegaNav } from "@/components/omega-dao/omega-nav"
import { RealityCheck } from "@/components/omega-dao/reality-check"
import { SectionHeader } from "@/components/omega-dao/section-header"
import { FeatureCard } from "@/components/omega-dao/feature-card"

const subpages = [
  {
    title: "Dashboard",
    description: "Governance Simulator mit Live-Voting und Proposal-System",
    href: "/projekte/omega-dao/dashboard",
    icon: LayoutDashboard,
    color: "cyan" as const,
  },
  {
    title: "Manifesto",
    description: "Die Vision einer dezentralen Koordinationsinfrastruktur",
    href: "/projekte/omega-dao/manifesto",
    icon: FileText,
    color: "violet" as const,
  },
  {
    title: "Architektur",
    description: "Technische Schichten und Systemdesign",
    href: "/projekte/omega-dao/architecture",
    icon: Layers,
    color: "cyan" as const,
  },
  {
    title: "Governance",
    description: "Proposal Lifecycle und dezentrale Entscheidungsfindung",
    href: "/projekte/omega-dao/governance",
    icon: Vote,
    color: "emerald" as const,
  },
  {
    title: "Roadmap",
    description: "Entwicklungsphasen und technische Meilensteine",
    href: "/projekte/omega-dao/roadmap",
    icon: Map,
    color: "amber" as const,
  },
  {
    title: "Module",
    description: "Systemkatalog aller technischen Komponenten",
    href: "/projekte/omega-dao/modules",
    icon: Cpu,
    color: "violet" as const,
  },
  {
    title: "Infografik",
    description: "Visuelle Systemübersicht und Datenflüsse",
    href: "/projekte/omega-dao/infographic",
    icon: Network,
    color: "cyan" as const,
  },
  {
    title: "Civilization Stack",
    description: "Langfristige Vision digitaler Infrastruktur",
    href: "/projekte/omega-dao/civilization",
    icon: Globe,
    color: "emerald" as const,
  },
  {
    title: "Smart Cities",
    description: "Urbane Systeme und regionale Vernetzung",
    href: "/projekte/omega-dao/smart-cities",
    icon: Building2,
    color: "amber" as const,
  },
  {
    title: "Swarm AI",
    description: "Dezentrale Intelligenz und KI-Koordination",
    href: "/projekte/omega-dao/swarm-ai",
    icon: Brain,
    color: "violet" as const,
  },
]

const civilizationStack = [
  { layer: "Governance Layer", desc: "Dezentrale Entscheidungsfindung", icon: Vote },
  { layer: "Coordination Layer", desc: "KI-gestützte Zusammenarbeit", icon: Users },
  { layer: "Knowledge Layer", desc: "Verteiltes Wissen und Dokumentation", icon: BookOpen },
  { layer: "Infrastructure Layer", desc: "Modulare digitale Systeme", icon: Building2 },
  { layer: "Trust Layer", desc: "Transparenz und Verifizierung", icon: Shield },
]

const principles = [
  {
    title: "Credible Neutrality",
    description: "Systeme, die keine Partei bevorzugen und transparent für alle funktionieren.",
    icon: Shield,
  },
  {
    title: "Collective Intelligence",
    description: "Die Weisheit der Gemeinschaft durch strukturierte Koordination nutzen.",
    icon: Users,
  },
  {
    title: "Public Goods",
    description: "Infrastruktur, die allen zugute kommt und nachhaltig finanziert wird.",
    icon: Globe,
  },
  {
    title: "Modular Design",
    description: "Komponenten, die unabhängig entwickelt und kombiniert werden können.",
    icon: Layers,
  },
]

const ausbildungRelevanz = [
  { skill: "Anwendungsplanung", desc: "Konzeption komplexer Softwaresysteme" },
  { skill: "Frontend-Entwicklung", desc: "React, TypeScript, Tailwind CSS" },
  { skill: "Backend & APIs", desc: "REST-Design, Datenverarbeitung" },
  { skill: "Datenbankmodellierung", desc: "Relationale Strukturen, PostgreSQL" },
  { skill: "IT-Sicherheit", desc: "Authentifizierung, Zugriffskontrolle" },
  { skill: "Systemintegration", desc: "Modulare Architektur, API-Integration" },
  { skill: "Deployment", desc: "CI/CD, Cloud-Infrastruktur" },
  { skill: "KI-Grundlagen", desc: "LLM-Integration, Prompt Engineering" },
]

export default function OmegaDaoPage() {
  return (
    <div className="min-h-screen bg-[#07111c] text-white">
      <OmegaNav />
      
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-violet-500/5 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAwLTRzMCAyIDAgNCAwIDQgMCA0LTIgMiAwIDIgMC0yIDAtNHoiIHN0cm9rZT0iIzY2ZGJmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4wMyIvPjwvZz48L3N2Zz4=')] opacity-50" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 px-6">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-8"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-sm font-mono">Portfolio-Projekt von Amine Radi</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          >
            <span className="text-white">Omega</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">DAO</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-8 leading-relaxed"
          >
            Ein dezentrales Innovations-Netzwerk inspiriert von Schwarmintelligenz, 
            Blockchain-Governance, KI-Koordination und modularer digitaler Infrastruktur.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-cyan-400 font-mono mb-12"
          >
            &quot;Mein Versuch, kollektive Intelligenz in digitale Infrastruktur zu übersetzen.&quot;
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/projekte/omega-dao/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-xl font-medium hover:from-cyan-400 hover:to-cyan-500 transition-all shadow-lg shadow-cyan-500/25"
            >
              <LayoutDashboard className="w-5 h-5" />
              Dashboard Demo
            </Link>
            <Link
              href="/projekte/omega-dao/architecture"
              className="inline-flex items-center gap-2 px-8 py-4 border border-cyan-500/30 text-cyan-400 rounded-xl font-medium hover:bg-cyan-500/10 transition-all"
            >
              <Layers className="w-5 h-5" />
              Architektur
            </Link>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-cyan-500/30 flex items-start justify-center p-2"
            >
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-2 rounded-full bg-cyan-400"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Reality Check Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <RealityCheck />
        </div>
      </section>

      {/* Strategic Thesis */}
      <section className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="Strategische These"
            title="Warum"
            highlight="Omega DAO?"
            description="Die Koordination von Menschen, Ressourcen und Ideen ist das zentrale Problem des 21. Jahrhunderts."
          />

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {principles.map((principle, index) => (
              <FeatureCard
                key={principle.title}
                icon={principle.icon}
                title={principle.title}
                description={principle.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Civilization Stack */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="Systemarchitektur"
            title="Omega Civilization"
            highlight="Stack"
            description="Aufeinander aufbauende Schichten für eine modulare digitale Gesellschaft."
          />

          <div className="relative mt-12">
            {/* Connection line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-violet-500/50 to-emerald-500/50 hidden md:block" />
            
            <div className="space-y-6">
              {civilizationStack.map((layer, index) => (
                <motion.div
                  key={layer.layer}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex items-center gap-6 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className={`inline-block p-6 rounded-2xl border border-cyan-500/20 bg-[#0a1628]/80 backdrop-blur-sm ${index % 2 === 0 ? "md:ml-auto" : ""}`}>
                      <div className="flex items-center gap-3 mb-2">
                        <layer.icon className="w-5 h-5 text-cyan-400" />
                        <h3 className="text-lg font-bold text-white">{layer.layer}</h3>
                      </div>
                      <p className="text-gray-400 text-sm">{layer.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-4 h-4 rounded-full bg-cyan-500 border-4 border-[#07111c] relative z-10" />
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Subpages Grid */}
      <section className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="Erkunden"
            title="Alle"
            highlight="Bereiche"
            description="Tauche tiefer in die verschiedenen Aspekte von Omega DAO ein."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {subpages.map((page, index) => (
              <FeatureCard
                key={page.title}
                icon={page.icon}
                title={page.title}
                description={page.description}
                href={page.href}
                color={page.color}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Ausbildungs-Relevanz */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-transparent via-violet-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="Fachinformatiker Relevanz"
            title="Warum dieses Projekt für die"
            highlight="Ausbildung relevant ist"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/5 to-transparent mb-12"
          >
            <p className="text-gray-300 text-lg leading-relaxed text-center">
              Dieses Projekt zeigt strukturiertes technisches Denken, Systemverständnis, 
              Lernmotivation und die Fähigkeit, eine große Vision in baubare 
              Software-Komponenten zu übersetzen.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ausbildungRelevanz.map((item, index) => (
              <motion.div
                key={item.skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="p-4 rounded-xl border border-gray-800 bg-gray-900/30 hover:border-cyan-500/30 transition-all"
              >
                <h4 className="text-white font-medium mb-1">{item.skill}</h4>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/10"
          >
            <Rocket className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Bereit für das Dashboard?
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Erlebe den interaktiven Governance-Simulator mit Live-Voting, 
              Proposal-Management und System-Monitoring.
            </p>
            <Link
              href="/projekte/omega-dao/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-xl font-medium hover:opacity-90 transition-all"
            >
              Dashboard öffnen
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-500/30 flex items-center justify-center">
              <span className="text-cyan-400 font-mono text-sm font-bold">Ω</span>
            </div>
            <span className="text-gray-400 text-sm">
              Omega DAO — Portfolio-Projekt von <span className="text-white">Amine Radi</span>
            </span>
          </div>
          <Link
            href="/"
            className="text-gray-400 hover:text-cyan-400 text-sm transition-colors"
          >
            Zurück zum Portfolio &rarr;
          </Link>
        </div>
      </footer>
    </div>
  )
}
