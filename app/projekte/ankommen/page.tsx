"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Code2, Database, Server, Layers, FileText, Cpu, Shield, Clock, ArrowUpRight } from "lucide-react"

const techStack = [
  {
    category: "Frontend",
    name: "React / Next.js",
    pill: "UI",
    features: [
      "Komponentenbasierte Oberfläche für Upload, Dashboard, Fallansicht und Ergebnisdarstellung",
      "Geeignet für klare Trennung zwischen Layout, Logik und wiederverwendbaren UI-Bausteinen",
      "Besonders nützlich für formularlastige und statusabhängige Anwendungen",
    ],
  },
  {
    category: "Backend",
    name: "Node.js + TypeScript",
    pill: "API",
    features: [
      "Typsichere Services für Dokumentanalyse, Fallverwaltung und Aktionslogik",
      "TypeScript reduziert Fehler an Schnittstellen und verbessert Wartbarkeit",
      "Gut geeignet für JSON-APIs, Worker-Prozesse und modulare Service-Schichten",
    ],
  },
  {
    category: "Application Server",
    name: "Fastify",
    pill: "HTTP",
    features: [
      "Schlankes und schnelles Framework für strukturierte REST-Endpunkte",
      "Sehr gut für Validierung, Middleware und saubere Trennung von Request-Handling und Business-Logik",
      "Hilfreich, wenn man performante APIs mit klaren Contracts bauen möchte",
    ],
  },
  {
    category: "Persistenz",
    name: "PostgreSQL",
    pill: "DB",
    features: [
      "Relationale Speicherung für Benutzer, Fälle, Dokumente, Aktionen und extrahierte Daten",
      "Transaktionen und Constraints für stabile Datenkonsistenz",
      "Gut skalierbar, breit dokumentiert, bewährt in produktiven Anwendungen",
    ],
  },
]

const architectureLayers = [
  {
    name: "Präsentation",
    desc: "React-Komponenten für Formulare, Listen, Status-Anzeigen",
    tags: ["React", "Tailwind", "Zod Forms"],
  },
  {
    name: "API-Schicht",
    desc: "Fastify-Routen mit JSON-Validierung, Auth-Middleware",
    tags: ["Fastify", "JWT", "Validation"],
  },
  {
    name: "Service-Layer",
    desc: "Business-Logik: Fallverwaltung, Verarbeitung, Klassifikation",
    tags: ["TypeScript", "Services", "Workers"],
  },
  {
    name: "Datenzugriff",
    desc: "Prisma ORM für typsichere Queries und Migrationen",
    tags: ["Prisma", "PostgreSQL", "Migrations"],
  },
]

const dataModels = [
  { name: "users", fields: ["id UUID PK", "email", "password_hash", "role", "created_at"] },
  { name: "cases", fields: ["id UUID PK", "user_id FK", "title", "status", "created_at"] },
  { name: "documents", fields: ["id UUID PK", "case_id FK", "file_url", "ocr_text", "doc_type"] },
  { name: "actions", fields: ["id UUID PK", "case_id FK", "type", "deadline", "status"] },
  { name: "extractions", fields: ["id UUID PK", "document_id FK", "field_name", "value", "confidence"] },
]

const apiEndpoints = [
  { method: "POST", path: "/api/cases", desc: "Neuen Fall anlegen" },
  { method: "GET", path: "/api/cases/:id", desc: "Fall mit Dokumenten abrufen" },
  { method: "POST", path: "/api/documents/upload", desc: "Dokument hochladen und OCR starten" },
  { method: "GET", path: "/api/documents/:id/extractions", desc: "Extrahierte Felder abrufen" },
  { method: "POST", path: "/api/actions", desc: "Aktion erstellen" },
  { method: "PATCH", path: "/api/actions/:id/status", desc: "Aktionsstatus aktualisieren" },
]

const phases = [
  { n: "01", title: "Projektsetup", time: "Woche 1-2", desc: "Repository, CI/CD, DB-Schema, Auth-Grundlage" },
  { n: "02", title: "Kern-Features", time: "Woche 3-6", desc: "Upload, OCR-Anbindung, Extraktion, Fallverwaltung" },
  { n: "03", title: "Verfeinerung", time: "Woche 7-9", desc: "UI-Polish, Fehlerbehandlung, Validierung, Tests" },
  { n: "04", title: "Dokumentation", time: "Woche 10", desc: "API-Docs, Readme, Deployment-Guide, Präsentation" },
]

export default function AnkommenProjectPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-mono text-sm">Zurück zur Hauptseite</span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
              <span className="font-mono text-accent text-sm font-bold">AK</span>
            </div>
            <span className="font-serif font-bold text-foreground">Ankommen</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-8"
          >
            <span className="font-mono text-accent text-xs uppercase tracking-wider">
              Fachinformatik Anwendungsentwicklung
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-5xl md:text-7xl font-bold text-foreground mb-6"
          >
            Ein Projekt für <span className="text-accent">Anwendungsentwicklung</span>,<br />
            nicht nur eine Idee.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-3xl leading-relaxed mb-10"
          >
            Mich interessiert an Software nicht nur die Oberfläche, sondern die Frage,
            wie aus einem realen Problem eine <span className="text-foreground font-medium">durchdachte Anwendung</span> wird:
            mit klarer Architektur, sauberem Datenmodell, verständlichen Schnittstellen
            und einer Logik, die auch dann stabil bleibt, wenn Eingaben unvollständig oder fehlerhaft sind.
          </motion.p>

          {/* Tech Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { label: "UI & State", value: "React" },
              { label: "Typsicherheit", value: "TypeScript" },
              { label: "API Layer", value: "Fastify" },
              { label: "Relationale Daten", value: "PostgreSQL" },
            ].map((stat) => (
              <div key={stat.label} className="p-5 rounded-xl border border-border bg-card/50">
                <p className="font-serif text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-8 md:p-10 rounded-2xl border border-border bg-gradient-to-br from-card via-card to-accent/5"
          >
            <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
              Was mich an Anwendungsentwicklung reizt
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Gute Software ist für mich nicht laut. Sie ist klar. Sie nimmt ein unordentliches Problem,
              zerlegt es in verlässliche Bausteine und setzt daraus etwas zusammen,
              das für den Nutzer ruhig, logisch und nützlich wirkt. Genau deshalb ist dieses Projekt für mich interessant:
              Es verbindet Benutzeroberfläche, Backend-Logik, Datenhaltung, Textverarbeitung und KI-gestützte Analyse
              zu einer Anwendung, die mehr sein muss als nur schön - sie muss <span className="text-accent font-medium">verständlich funktionieren</span>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="text-accent text-sm uppercase tracking-widest font-mono">Technologie-Stack</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4 mb-4">
              Die eingesetzten Technologien
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Für ein Projekt in der Anwendungsentwicklung ist entscheidend, dass jede Technologie
              eine nachvollziehbare Aufgabe übernimmt.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl border border-border bg-card/50 hover:border-accent/30 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{tech.category}</p>
                    <h3 className="font-serif text-2xl font-bold text-foreground mt-1">{tech.name}</h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-mono">{tech.pill}</span>
                </div>
                <ul className="space-y-3">
                  {tech.features.map((feature, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground">
                      <span className="text-accent">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="py-20 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="text-accent text-sm uppercase tracking-widest font-mono">Architektur</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4 mb-4">
              Schichten der Anwendung
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Eine klare Trennung zwischen UI, API, Business-Logik und Datenzugriff macht den Code wartbar und testbar.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Layer Stack */}
            <div className="space-y-4">
              {architectureLayers.map((layer, index) => (
                <motion.div
                  key={layer.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative p-5 rounded-xl border border-border bg-card/50"
                >
                  <div className="absolute top-0 bottom-0 left-0 w-1 rounded-l-xl bg-gradient-to-b from-accent to-accent/50" />
                  <h4 className="font-serif text-xl font-bold text-foreground mb-2 pl-3">{layer.name}</h4>
                  <p className="text-muted-foreground mb-3 pl-3">{layer.desc}</p>
                  <div className="flex flex-wrap gap-2 pl-3">
                    {layer.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 rounded-full bg-secondary text-xs text-muted-foreground">{tag}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Flow Diagram */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl border border-border bg-card/50"
            >
              <h3 className="text-accent text-sm uppercase tracking-widest font-mono mb-6">Verarbeitungsfluss</h3>
              <div className="space-y-4">
                {[
                  { step: "1. Upload", desc: "Nutzer lädt Dokument hoch" },
                  { step: "2. OCR", desc: "Texterkennung extrahiert Inhalt" },
                  { step: "3. Klassifikation", desc: "System erkennt Dokumenttyp" },
                  { step: "4. Extraktion", desc: "Relevante Felder werden identifiziert" },
                  { step: "5. Aktion", desc: "System schlägt nächste Schritte vor" },
                ].map((item, index) => (
                  <div key={item.step}>
                    <div className="p-4 rounded-lg border border-border bg-secondary/30">
                      <p className="font-medium text-foreground">{item.step}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    {index < 4 && <div className="text-accent font-mono text-center py-2">↓</div>}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Data Model */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="text-accent text-sm uppercase tracking-widest font-mono">Datenmodell</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4 mb-4">
              Datenbankstruktur
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Ein sauber normalisiertes Schema mit klaren Beziehungen zwischen Benutzern, Fällen, Dokumenten und Aktionen.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {dataModels.map((model, index) => (
              <motion.div
                key={model.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border border-border bg-card/50 overflow-hidden"
              >
                <div className="px-4 py-3 bg-accent/10 border-b border-border">
                  <p className="font-mono text-sm text-accent">{model.name}</p>
                </div>
                <ul className="p-4 space-y-2">
                  {model.fields.map((field) => (
                    <li key={field} className="flex justify-between text-xs">
                      <span className="text-muted-foreground font-mono">{field.split(" ")[0]}</span>
                      <span className="text-muted-foreground/60">{field.split(" ").slice(1).join(" ")}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* API Design */}
      <section className="py-20 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="text-accent text-sm uppercase tracking-widest font-mono">API-Design</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4 mb-4">
              REST-Endpunkte
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Klare, ressourcenorientierte Endpunkte für alle CRUD-Operationen und spezifische Business-Aktionen.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {apiEndpoints.map((endpoint, index) => (
              <motion.div
                key={endpoint.path}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card/50"
              >
                <span className={`px-3 py-1 rounded-lg font-mono text-xs font-bold ${
                  endpoint.method === "GET" ? "bg-accent/10 text-accent" :
                  endpoint.method === "POST" ? "bg-green-500/10 text-green-400" :
                  "bg-yellow-500/10 text-yellow-400"
                }`}>
                  {endpoint.method}
                </span>
                <div>
                  <code className="font-mono text-sm text-foreground">{endpoint.path}</code>
                  <p className="text-sm text-muted-foreground mt-1">{endpoint.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="text-accent text-sm uppercase tracking-widest font-mono">Projektphasen</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4 mb-4">
              Geplanter Ablauf
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl border border-border bg-card/50"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-accent text-sm">{phase.n}</span>
                  <span className="text-xs text-muted-foreground font-mono">{phase.time}</span>
                </div>
                <h4 className="font-serif text-xl font-bold text-foreground mb-2">{phase.title}</h4>
                <p className="text-muted-foreground text-sm">{phase.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/5 via-card to-accent/10 text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Interesse an meiner Arbeitsweise?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Dieses Projektkonzept zeigt, wie ich technische Probleme analysiere und strukturierte Lösungen entwickle.
              Ich freue mich über Gespräche zu Ausbildungsmöglichkeiten im Bereich Fachinformatik Anwendungsentwicklung.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-lg font-medium hover:bg-accent/90 transition-colors"
              >
                Kontakt aufnehmen
                <ArrowUpRight className="w-5 h-5" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-8 py-4 border border-border rounded-lg font-medium text-foreground hover:bg-secondary transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Zur Hauptseite
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground font-mono">
            Ankommen — Technisches Projektkonzept von Amine Radi
          </p>
          <Link href="/" className="text-sm text-accent hover:underline">
            www.amineradi.de
          </Link>
        </div>
      </footer>
    </main>
  )
}
