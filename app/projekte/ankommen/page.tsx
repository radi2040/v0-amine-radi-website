"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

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
    name: "1. Input Layer",
    desc: "Datei-Upload, MIME-Type-Prüfung, Größenkontrolle, Berechtigungsprüfung und Übergabe an den Storage-Service.",
    tags: ["Validation", "Upload", "Auth Check"],
  },
  {
    name: "2. OCR & Normalization",
    desc: "Textextraktion aus Bild oder PDF, Bereinigung von OCR-Artefakten, Normalisierung von Datums- und Absatzstrukturen.",
    tags: ["OCR", "Parsing", "Cleanup"],
  },
  {
    name: "3. Analysis Service",
    desc: "Dokumenttyp, Institution, Frist und Risikostufe werden erkannt. Relevante Entitäten werden strukturiert extrahiert.",
    tags: ["Classification", "Entities", "Confidence"],
  },
  {
    name: "4. Action Logic",
    desc: "Aus Analyse und Nutzerkontext werden To-dos, Prioritäten, Erklärungen und Antwortvorschläge abgeleitet.",
    tags: ["Business Logic", "Checklists", "Drafting"],
  },
  {
    name: "5. Persistence Layer",
    desc: "Fälle, Dokumente, Aktionen, Entitäten und Statuswechsel werden in strukturierter Form gespeichert.",
    tags: ["PostgreSQL", "Versioning", "Audit"],
  },
]

const dataModels = [
  { name: "users", fields: [{ n: "id", t: "uuid" }, { n: "email", t: "text" }, { n: "password_hash", t: "text" }, { n: "preferred_language", t: "text" }, { n: "city", t: "text" }] },
  { name: "cases", fields: [{ n: "id", t: "uuid" }, { n: "user_id", t: "fk" }, { n: "case_type", t: "text" }, { n: "status", t: "enum" }, { n: "deadline_at", t: "timestamp" }] },
  { name: "documents", fields: [{ n: "id", t: "uuid" }, { n: "case_id", t: "fk" }, { n: "storage_key", t: "text" }, { n: "ocr_text", t: "text" }, { n: "source_type", t: "enum" }] },
  { name: "entities", fields: [{ n: "id", t: "uuid" }, { n: "document_id", t: "fk" }, { n: "entity_type", t: "text" }, { n: "entity_value", t: "text" }, { n: "confidence", t: "numeric" }] },
  { name: "actions", fields: [{ n: "id", t: "uuid" }, { n: "case_id", t: "fk" }, { n: "action_type", t: "text" }, { n: "priority", t: "int" }, { n: "completed_at", t: "timestamp" }] },
]

const apiEndpointsCore = [
  { method: "POST", path: "/api/documents", desc: "Upload von PDF oder Bilddatei. Rückgabe einer document_id und eines initialen Status." },
  { method: "POST", path: "/api/documents/{id}/analyze", desc: "Startet OCR, Parsing und Klassifikation für ein bestimmtes Dokument." },
  { method: "POST", path: "/api/cases", desc: "Erzeugt einen neuen Fall aus Dokument und Nutzerkontext." },
  { method: "GET", path: "/api/cases/{id}", desc: "Lädt Fall, Dokumente, erkannte Entitäten und offene Aktionen für die Detailseite." },
]

const apiEndpointsOutput = [
  { method: "POST", path: "/api/cases/{id}/actions/generate", desc: "Erzeugt priorisierte To-dos auf Basis des Fallstatus und der Analyseergebnisse." },
  { method: "POST", path: "/api/letters/draft", desc: "Erstellt einen Entwurf für ein formelles Antwortschreiben." },
  { method: "POST", path: "/api/simulations", desc: "Erzeugt Gesprächsszenarien für Behörde, Krankenkasse oder Vermieter." },
  { method: "PATCH", path: "/api/actions/{id}", desc: "Aktualisiert Status oder Priorität einer Aufgabe, zum Beispiel auf erledigt." },
]

const statusLogic = [
  { status: "uploaded", meaning: "Dokument wurde hochgeladen, aber noch nicht vollständig verarbeitet.", benefit: "Die UI kann sofort Feedback geben, auch wenn die Analyse noch läuft." },
  { status: "parsed", meaning: "OCR und Textnormalisierung wurden abgeschlossen.", benefit: "Das Dokument ist jetzt bereit für fachliche Analyse." },
  { status: "classified", meaning: "Typ, Institution und Frist wurden erkannt.", benefit: "Weitere Services können auf strukturierten Daten aufbauen." },
  { status: "needs_review", meaning: "Das System ist unsicher oder es fehlen Informationen.", benefit: "Die Anwendung bleibt ehrlich und fordert manuelle Prüfung an." },
  { status: "actionable", meaning: "Konkrete Schritte wurden erfolgreich erzeugt.", benefit: "Der Nutzer kann sinnvoll weiterarbeiten, statt nur Text zu lesen." },
  { status: "resolved", meaning: "Der Fall ist aus Sicht des Nutzers erledigt.", benefit: "Archivierung und spätere Nachvollziehbarkeit bleiben möglich." },
]

const aeReasons = [
  {
    title: "Frontend-Denken",
    desc: "Die Anwendung muss Informationen so darstellen, dass Nutzer auch bei komplexen Fällen nicht den Überblick verlieren.",
    points: ["Formulare und Upload-Komponenten", "Statusanzeigen und Feedback", "Lesbare Ergebnisdarstellung"],
  },
  {
    title: "Backend-Denken",
    desc: "Die Fachlogik darf nicht im Frontend verschwinden, sondern muss im Backend sauber gekapselt sein.",
    points: ["Services für Analyse und Aktionslogik", "Rollen und Zuständigkeiten pro Modul", "Saubere Schnittstellen zwischen Layers"],
  },
  {
    title: "Software-Qualität",
    desc: "Gerade bei sensiblen Inhalten ist gute Software nicht nur funktional, sondern auch vorsichtig und nachvollziehbar.",
    points: ["Tests für Statuslogik und Parser", "Validierte Eingaben", "Ehrlicher Umgang mit Unsicherheit"],
  },
]

const phases = [
  { n: "01", label: "Basis", title: "Projektgerüst", desc: "Frontend-Struktur, API-Grundlage, Authentifizierung und Basis-Datenmodell aufsetzen." },
  { n: "02", label: "Dokumente", title: "Upload & OCR", desc: "Datei-Handling, Textgewinnung und Normalisierung als stabile Grundlage der Anwendung implementieren." },
  { n: "03", label: "Fachlogik", title: "Analyse & Aktionen", desc: "Dokumentklassifikation, Fristenerkennung und Generierung der nächsten Schritte ergänzen." },
  { n: "04", label: "Reife", title: "Tests & Betrieb", desc: "Monitoring, Fehlerbehandlung, Background Jobs und Qualitätsverbesserungen ergänzen." },
]

const processingSteps = [
  { step: "Upload", desc: "Das Frontend übermittelt Bild oder PDF an das Backend. Die Datei wird validiert und im Storage abgelegt." },
  { step: "OCR", desc: "Der Text wird extrahiert. Falls nötig, wird das Bild vorher verbessert oder standardisiert." },
  { step: "Parsing", desc: "Der Text wird bereinigt und in eine Form gebracht, die für Analyse und Extraktion geeignet ist." },
  { step: "Analyse", desc: "Das System erkennt Dokumenttyp, Behörde, Fristen und mögliche Handlungspunkte." },
  { step: "Aktionslogik", desc: "Checklisten, Erklärungen und Entwürfe werden erzeugt und dem Nutzer strukturiert präsentiert." },
  { step: "Speicherung", desc: "Alle Ergebnisse werden einem Fall zugeordnet und für spätere Bearbeitung verfügbar gemacht." },
]

export default function AnkommenProjectPage() {
  return (
    <main className="min-h-screen bg-[#07111c] text-[#eef5ff] antialiased">
      {/* Gradient Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-[12%] w-[600px] h-[600px] bg-[#66dbff]/10 rounded-full blur-[200px]" />
        <div className="absolute top-[10%] right-[16%] w-[500px] h-[500px] bg-[#a286ff]/10 rounded-full blur-[200px]" />
      </div>

      {/* Noise Texture Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#07111c]/75 border-b border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 text-[#7d90aa] hover:text-[#66dbff] transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-mono text-xs hidden sm:inline">Zurück zur Hauptseite</span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-[42px] h-[42px] rounded-[14px] grid place-items-center bg-gradient-to-br from-[#66dbff]/20 to-[#6a8dff]/20 border border-[#66dbff]/20 shadow-[0_0_24px_rgba(102,219,255,0.12)]">
              <span className="font-mono text-[#66dbff] text-xs font-bold">AK</span>
            </div>
            <span className="font-display font-bold tracking-tight">Ankommen</span>
          </div>
          <ul className="hidden md:flex gap-6">
            {["Stack", "Architektur", "Datenmodell", "API", "AE"].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="font-mono text-xs text-[#7d90aa] hover:text-[#66dbff] transition-colors">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Hero */}
        <section className="pt-16 md:pt-20 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex gap-2 items-center px-4 py-2 rounded-full border border-[#66dbff]/15 bg-[#66dbff]/5 mb-6"
          >
            <span className="font-mono text-[#66dbff] text-[11px] uppercase tracking-[0.14em]">
              Fachinformatik Anwendungsentwicklung
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-[1.12fr_0.88fr] gap-6 items-stretch">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-[clamp(42px,7vw,80px)] leading-[0.93] tracking-[-0.055em] mb-5"
              >
                Ein Projekt für <span className="text-[#66dbff]">Anwendungsentwicklung</span>, nicht nur eine Idee.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg md:text-xl text-[#b9c8dd] leading-relaxed max-w-[860px] mb-6"
              >
                Mich interessiert an Software nicht nur die Oberfläche, sondern die Frage,
                wie aus einem realen Problem eine <strong className="text-[#eef5ff]">durchdachte Anwendung</strong> wird:
                mit klarer Architektur, sauberem Datenmodell, verständlichen Schnittstellen
                und einer Logik, die auch dann stabil bleibt, wenn Eingaben unvollständig oder fehlerhaft sind.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="flex flex-wrap gap-3 mb-6"
              >
                <a href="#stack" className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[18px] font-semibold bg-gradient-to-br from-[#66dbff] to-[#9ceeff] text-[#021019] shadow-[0_12px_34px_rgba(102,219,255,0.2)] transition-transform hover:scale-[1.02]">
                  Technologien ansehen
                </a>
                <a href="#ae" className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[18px] font-semibold bg-white/[0.03] border border-white/[0.08] text-[#eef5ff] transition-all hover:bg-white/[0.06]">
                  Bezug zu AE
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3"
              >
                {[
                  { value: "React", label: "UI & State" },
                  { value: "TypeScript", label: "Typsicherheit" },
                  { value: "Fastify", label: "API Layer" },
                  { value: "PostgreSQL", label: "Relationale Daten" },
                ].map((stat) => (
                  <div key={stat.label} className="p-4 rounded-[20px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]">
                    <p className="font-display text-2xl font-bold tracking-[-0.04em]">{stat.value}</p>
                    <p className="mt-1 font-mono text-[11px] text-[#7d90aa] uppercase tracking-[0.08em]">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Terminal */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative p-5 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)] overflow-hidden"
            >
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#66dbff]/5 via-transparent to-[#a286ff]/5" />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff7c88]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ffc868]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#6ff8a4]" />
                  </div>
                  <span className="font-mono text-[11px] text-[#7d90aa]">ankommen/app-overview.yaml</span>
                </div>
                <pre className="font-mono text-[13px] leading-[1.9] text-[#d9efff] whitespace-pre-wrap">
{`frontend: `}<span className="text-[#d8bbff]">React / Next.js</span>{`
backend: `}<span className="text-[#d8bbff]">Node.js + TypeScript + Fastify</span>{`
database: `}<span className="text-[#d8bbff]">PostgreSQL</span>{`
cache: `}<span className="text-[#d8bbff]">Redis</span>{`
storage: `}<span className="text-[#d8bbff]">S3-kompatibel</span>{`
ocr: `}<span className="text-[#d8bbff]">Tesseract oder Cloud Vision</span>{`
llm-layer: `}<span className="text-[#d8bbff]">Klassifikation, Extraktion, Erklärung</span>{`
ziel: `}<span className="text-[#c9ff8b]">eine saubere Anwendung mit nachvollziehbarer Logik</span>
                </pre>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Quote */}
        <section className="py-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 md:p-8 rounded-[24px] bg-[radial-gradient(circle_at_top_right,rgba(102,219,255,0.09),transparent_30%),linear-gradient(180deg,rgba(18,31,48,0.96),rgba(13,24,38,0.96))] border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
          >
            <h3 className="font-display text-2xl font-bold tracking-[-0.03em] mb-4">Was mich an Anwendungsentwicklung reizt</h3>
            <p className="text-lg leading-[1.9] text-[#eef5ff]">
              Gute Software ist für mich nicht laut. Sie ist klar. Sie nimmt ein unordentliches Problem,
              zerlegt es in verlässliche Bausteine und setzt daraus etwas zusammen,
              das für den Nutzer ruhig, logisch und nützlich wirkt. Genau deshalb ist dieses Projekt für mich interessant:
              Es verbindet Benutzeroberfläche, Backend-Logik, Datenhaltung, Textverarbeitung und KI-gestützte Analyse
              zu einer Anwendung, die mehr sein muss als nur &quot;schön&quot; — sie muss <span className="text-[#66dbff]">verständlich funktionieren</span>.
            </p>
          </motion.div>
        </section>

        {/* Tech Stack */}
        <section className="py-10" id="stack">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 pb-5 border-b border-white/[0.08]"
          >
            <span className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.14em]">Technologie-Stack</span>
            <h2 className="font-display text-[clamp(28px,4.4vw,48px)] leading-[0.98] tracking-[-0.045em] mt-3">
              Die eingesetzten Technologien und ihr konkreter Nutzen in der Anwendung.
            </h2>
            <p className="mt-4 text-[17px] text-[#b9c8dd] max-w-[900px]">
              Für ein Projekt in der Anwendungsentwicklung ist entscheidend, dass jede Technologie
              eine nachvollziehbare Aufgabe übernimmt.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-5 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
              >
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div>
                    <p className="font-mono text-[11px] text-[#7d90aa] uppercase">{tech.category}</p>
                    <h3 className="font-display text-xl font-bold tracking-[-0.03em] mt-1">{tech.name}</h3>
                  </div>
                  <span className="px-2.5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.08em] bg-[#66dbff]/10 text-[#66dbff] border border-[#66dbff]/15">
                    {tech.pill}
                  </span>
                </div>
                <ul className="space-y-2">
                  {tech.features.map((feature, i) => (
                    <li key={i} className="flex gap-2 text-sm text-[#b9c8dd]">
                      <span className="text-[#b8ff78]">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Supplementary Cards */}
          <div className="grid md:grid-cols-2 gap-4 mt-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
            >
              <h3 className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.12em] mb-3">Ergänzende Infrastruktur</h3>
              <h4 className="font-display text-xl font-bold tracking-[-0.03em] mb-4">Technologien, die im echten Betrieb fast immer wichtig werden.</h4>
              <ul className="space-y-2">
                {[
                  { bold: "Redis", text: "für Caching, Background Jobs und kurzlebige Zustände" },
                  { bold: "S3-kompatibler Objektspeicher", text: "für PDF- und Bilddateien" },
                  { bold: "Docker", text: "für reproduzierbare Entwicklung und saubere Deployments" },
                  { bold: "GitHub Actions", text: "für Build, Tests und automatische Bereitstellung" },
                ].map((item) => (
                  <li key={item.bold} className="flex gap-2 text-[#b9c8dd] border-b border-white/[0.06] pb-2 last:border-0">
                    <span className="text-[#66dbff] font-mono">→</span>
                    <span><strong className="text-[#eef5ff]">{item.bold}</strong> {item.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
            >
              <h3 className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.12em] mb-3">Textverarbeitung und KI</h3>
              <h4 className="font-display text-xl font-bold tracking-[-0.03em] mb-4">Warum OCR und LLM hier keine Spielerei, sondern Teil der Fachlogik sind.</h4>
              <ul className="space-y-2">
                {[
                  "OCR extrahiert den Rohtext aus gescannten Schreiben oder Fotos",
                  "Ein LLM übernimmt danach Klassifikation, Extraktion und sprachliche Vereinfachung",
                  "Die Trennung dieser Schritte macht das System nachvollziehbarer und testbarer",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-[#b9c8dd] border-b border-white/[0.06] pb-2 last:border-0">
                    <span className="text-[#66dbff] font-mono">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Architecture */}
        <section className="py-10" id="architektur">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 pb-5 border-b border-white/[0.08]"
          >
            <span className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.14em]">Architektur</span>
            <h2 className="font-display text-[clamp(28px,4.4vw,48px)] leading-[0.98] tracking-[-0.045em] mt-3">
              Von der Benutzereingabe bis zur fachlich sinnvollen Ausgabe.
            </h2>
            <p className="mt-4 text-[17px] text-[#b9c8dd] max-w-[900px]">
              In der Anwendungsentwicklung ist für mich besonders spannend,
              wie sich Anforderungen in überschaubare Schichten zerlegen lassen.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-5">
            {/* Layers */}
            <div className="space-y-3">
              {architectureLayers.map((layer, index) => (
                <motion.div
                  key={layer.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="relative p-5 rounded-[20px] border border-white/[0.07] bg-gradient-to-b from-white/[0.04] to-white/[0.02]"
                >
                  <div className="absolute top-0 bottom-0 left-0 w-1 rounded-l-[20px] bg-gradient-to-b from-[#66dbff] to-[#a286ff]" />
                  <h4 className="font-display text-xl font-bold tracking-[-0.03em] mb-1 pl-3">{layer.name}</h4>
                  <p className="text-[15px] text-[#b9c8dd] mb-3 pl-3">{layer.desc}</p>
                  <div className="flex flex-wrap gap-2 pl-3">
                    {layer.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1.5 rounded-full border border-white/[0.07] bg-white/[0.03] text-[#7d90aa] font-mono text-[11px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Processing Flow */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
            >
              <h3 className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.12em] mb-5">Verarbeitungskette</h3>
              <div className="space-y-1">
                {processingSteps.map((item, index) => (
                  <div key={item.step}>
                    <div className="p-4 rounded-[18px] border border-white/[0.07] bg-white/[0.03]">
                      <p className="font-semibold text-[#eef5ff]">{item.step}</p>
                      <p className="text-sm text-[#7d90aa] mt-1">{item.desc}</p>
                    </div>
                    {index < processingSteps.length - 1 && (
                      <p className="font-mono text-[#66dbff] text-center py-1.5">↓</p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Data Model */}
        <section className="py-10" id="datenmodell">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 pb-5 border-b border-white/[0.08]"
          >
            <span className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.14em]">Datenmodell</span>
            <h2 className="font-display text-[clamp(28px,4.4vw,48px)] leading-[0.98] tracking-[-0.045em] mt-3">
              Eine Anwendung wird erst wartbar, wenn die Daten sauber strukturiert sind.
            </h2>
            <p className="mt-4 text-[17px] text-[#b9c8dd] max-w-[900px]">
              Das Datenmodell bildet in gewisser Weise das Gedächtnis der Anwendung.
              Es entscheidet mit darüber, ob Erweiterungen später elegant oder chaotisch werden.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {dataModels.map((model, index) => (
              <motion.div
                key={model.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)] overflow-hidden"
              >
                <div className="px-4 py-3 bg-[#66dbff]/10 text-[#66dbff] font-mono text-xs">
                  {model.name}
                </div>
                <ul className="p-4 space-y-2">
                  {model.fields.map((field) => (
                    <li key={field.n} className="flex justify-between text-xs border-b border-white/[0.05] pb-2 last:border-0">
                      <span className="font-mono text-[#b9c8dd]">{field.n}</span>
                      <span className="text-[#7d90aa]">{field.t}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Model explanation cards */}
          <div className="grid md:grid-cols-2 gap-4 mt-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
            >
              <h3 className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.12em] mb-3">Warum dieses Modell gefällt mir für AE?</h3>
              <h4 className="font-display text-xl font-bold tracking-[-0.03em] mb-4">Weil es fachliche Klarheit in technische Struktur übersetzt.</h4>
              <ul className="space-y-2">
                {[
                  "Ein Nutzer kann mehrere Fälle haben",
                  "Ein Fall kann mehrere Dokumente enthalten",
                  "Ein Dokument kann mehrere erkannte Entitäten liefern",
                  "Ein Fall erzeugt mehrere Aktionen mit Priorität und Status",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-[#b9c8dd] border-b border-white/[0.06] pb-2 last:border-0">
                    <span className="text-[#66dbff] font-mono">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
            >
              <h3 className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.12em] mb-3">Wartbarkeit</h3>
              <h4 className="font-display text-xl font-bold tracking-[-0.03em] mb-4">Gute Modelle machen spätere Entwicklung leichter.</h4>
              <ul className="space-y-2">
                {[
                  "Neue Dokumenttypen können ergänzt werden, ohne das gesamte System umzubauen",
                  "Ein Admin-Bereich oder Audit-Log lässt sich später sauber integrieren",
                  "Die UI kann strukturierte Daten gezielt anzeigen, statt alles aus Freitext zu lesen",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-[#b9c8dd] border-b border-white/[0.06] pb-2 last:border-0">
                    <span className="text-[#66dbff] font-mono">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Status Logic */}
        <section className="py-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 pb-5 border-b border-white/[0.08]"
          >
            <span className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.14em]">Statuslogik</span>
            <h2 className="font-display text-[clamp(28px,4.4vw,48px)] leading-[0.98] tracking-[-0.045em] mt-3">
              Auch kleine Anwendungen profitieren von einem sauberen Lebenszyklus.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-x-auto rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
          >
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="px-5 py-4 text-left text-[#7d90aa] font-mono text-[11px] uppercase tracking-[0.1em] border-b border-white/[0.08]">Status</th>
                  <th className="px-5 py-4 text-left text-[#7d90aa] font-mono text-[11px] uppercase tracking-[0.1em] border-b border-white/[0.08]">Bedeutung</th>
                  <th className="px-5 py-4 text-left text-[#7d90aa] font-mono text-[11px] uppercase tracking-[0.1em] border-b border-white/[0.08]">Nutzen für die Anwendung</th>
                </tr>
              </thead>
              <tbody>
                {statusLogic.map((row) => (
                  <tr key={row.status}>
                    <td className="px-5 py-4 text-[#eef5ff] font-semibold border-b border-white/[0.06] align-top">{row.status}</td>
                    <td className="px-5 py-4 text-[#b9c8dd] border-b border-white/[0.06] align-top">{row.meaning}</td>
                    <td className="px-5 py-4 text-[#b9c8dd] border-b border-white/[0.06] align-top">{row.benefit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </section>

        {/* API */}
        <section className="py-10" id="api">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 pb-5 border-b border-white/[0.08]"
          >
            <span className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.14em]">API-Schnittstellen</span>
            <h2 className="font-display text-[clamp(28px,4.4vw,48px)] leading-[0.98] tracking-[-0.045em] mt-3">
              Die Anwendung lebt davon, dass ihre Schnittstellen klar und ruhig gestaltet sind.
            </h2>
            <p className="mt-4 text-[17px] text-[#b9c8dd] max-w-[900px]">
              Gute APIs sind nicht nur technisch korrekt. Sie erzählen auch etwas über die Qualität
              des Denkens hinter einer Anwendung.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {/* Core Endpoints */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
            >
              <h3 className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.12em] mb-5">Kern-Endpoints</h3>
              <div className="space-y-4">
                {apiEndpointsCore.map((ep) => (
                  <div key={ep.path} className="grid grid-cols-[80px_1fr] gap-3 border-b border-white/[0.06] pb-4 last:border-0">
                    <span className={`inline-flex justify-center px-3 py-1.5 rounded-[10px] font-mono text-[11px] font-bold ${
                      ep.method === "GET" ? "bg-[#66dbff]/10 text-[#66dbff] border border-[#66dbff]/15" :
                      ep.method === "POST" ? "bg-[#6ff8a4]/10 text-[#6ff8a4] border border-[#6ff8a4]/15" :
                      "bg-[#ffc868]/10 text-[#ffc868] border border-[#ffc868]/15"
                    }`}>
                      {ep.method}
                    </span>
                    <div>
                      <code className="font-mono text-xs text-[#eef5ff]">{ep.path}</code>
                      <p className="text-sm text-[#7d90aa] mt-1">{ep.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Output Endpoints */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
            >
              <h3 className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.12em] mb-5">Output-Endpoints</h3>
              <div className="space-y-4">
                {apiEndpointsOutput.map((ep) => (
                  <div key={ep.path} className="grid grid-cols-[80px_1fr] gap-3 border-b border-white/[0.06] pb-4 last:border-0">
                    <span className={`inline-flex justify-center px-3 py-1.5 rounded-[10px] font-mono text-[11px] font-bold ${
                      ep.method === "GET" ? "bg-[#66dbff]/10 text-[#66dbff] border border-[#66dbff]/15" :
                      ep.method === "POST" ? "bg-[#6ff8a4]/10 text-[#6ff8a4] border border-[#6ff8a4]/15" :
                      "bg-[#ffc868]/10 text-[#ffc868] border border-[#ffc868]/15"
                    }`}>
                      {ep.method}
                    </span>
                    <div>
                      <code className="font-mono text-xs text-[#eef5ff]">{ep.path}</code>
                      <p className="text-sm text-[#7d90aa] mt-1">{ep.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* API explanation cards */}
          <div className="grid md:grid-cols-2 gap-4 mt-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
            >
              <h3 className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.12em] mb-3">Warum diese API-Struktur?</h3>
              <h4 className="font-display text-xl font-bold tracking-[-0.03em] mb-4">Weil sie die Fachlogik lesbar hält.</h4>
              <ul className="space-y-2">
                {[
                  "Dokumente, Fälle und Aktionen sind als getrennte Verantwortungsbereiche modelliert",
                  "Das Frontend muss interne Analyseprozesse nicht kennen",
                  "Spätere Mobile- oder Admin-Oberflächen könnten dieselben Endpunkte nutzen",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-[#b9c8dd] border-b border-white/[0.06] pb-2 last:border-0">
                    <span className="text-[#66dbff] font-mono">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
            >
              <h3 className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.12em] mb-3">Asynchrone Verarbeitung</h3>
              <h4 className="font-display text-xl font-bold tracking-[-0.03em] mb-4">Gerade OCR und KI-Analyse sind nicht immer sofort verfügbar.</h4>
              <ul className="space-y-2">
                {[
                  "Analysejobs sollten über Queue oder Worker laufen",
                  "Die UI kann den Status zwischenspeichern und später aktualisieren",
                  "So bleibt die Anwendung auch bei größeren Dokumenten reaktionsfähig",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-[#b9c8dd] border-b border-white/[0.06] pb-2 last:border-0">
                    <span className="text-[#66dbff] font-mono">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* AE Section */}
        <section className="py-10" id="ae">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 pb-5 border-b border-white/[0.08]"
          >
            <span className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.14em]">Bezug zu Fachinformatik Anwendungsentwicklung</span>
            <h2 className="font-display text-[clamp(28px,4.4vw,48px)] leading-[0.98] tracking-[-0.045em] mt-3">
              Warum dieses Projekt gut zu Anwendungsentwicklung passt.
            </h2>
            <p className="mt-4 text-[17px] text-[#b9c8dd] max-w-[900px]">
              An diesem Projekt gefällt mir besonders, dass es fast alle Teile moderner Anwendungsentwicklung berührt:
              Benutzeroberflächen, API-Design, Datenmodellierung, Validierung, asynchrone Prozesse,
              Fehlerbehandlung und die Frage, wie fachliche Anforderungen in sauberen Code übersetzt werden.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4">
            {aeReasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
              >
                <h3 className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.12em] mb-3">{reason.title}</h3>
                <p className="text-[#b9c8dd] mb-4">{reason.desc}</p>
                <ul className="space-y-2">
                  {reason.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm text-[#7d90aa]">
                      <span className="text-[#66dbff] font-mono">→</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Phases */}
        <section className="py-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 pb-5 border-b border-white/[0.08]"
          >
            <span className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.14em]">Entwicklungsphasen</span>
            <h2 className="font-display text-[clamp(28px,4.4vw,48px)] leading-[0.98] tracking-[-0.045em] mt-3">
              Ein gutes Projekt wächst nicht chaotisch, sondern in klaren Schritten.
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[#66dbff] text-xs">Phase {phase.n}</span>
                  <span className="font-mono text-[#7d90aa] text-[11px]">{phase.label}</span>
                </div>
                <h4 className="font-display text-xl font-bold tracking-[-0.03em] mb-2">{phase.title}</h4>
                <p className="text-[#b9c8dd] text-sm">{phase.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-10 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-[28px] bg-[radial-gradient(circle_at_top_right,rgba(102,219,255,0.13),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(162,134,255,0.10),transparent_24%),linear-gradient(180deg,rgba(18,31,48,0.96),rgba(10,19,30,0.96))] border border-[#66dbff]/15 shadow-[0_0_50px_rgba(102,219,255,0.1)]"
          >
            <h2 className="font-display text-[clamp(24px,4vw,40px)] leading-[1.1] tracking-[-0.04em] mb-4">
              Mich interessiert an Software die Verbindung aus Technik, Klarheit und Wirkung.
            </h2>
            <p className="text-lg text-[#b9c8dd] max-w-[900px]">
              Genau deshalb wollte ich diese Version nicht wie eine trockene Dokumentation schreiben.
              Sie soll zeigen, dass technisches Denken präzise sein kann, ohne langweilig zu werden —
              und dass gute Anwendungsentwicklung nicht nur aus Funktionen besteht,
              sondern aus Struktur, Lesbarkeit und ruhiger Logik.
            </p>
            <div className="mt-6">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[18px] font-semibold bg-gradient-to-br from-[#66dbff] to-[#9ceeff] text-[#021019] shadow-[0_12px_34px_rgba(102,219,255,0.2)] transition-transform hover:scale-[1.02]"
              >
                Kontakt aufnehmen
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="py-10 border-t border-white/[0.06]">
          <p className="font-mono text-xs text-[#7d90aa]">
            Ankommen — Finale Projektseite für Fachinformatik Anwendungsentwicklung · Fokus auf Softwarearchitektur, API-Design, Datenmodell und technische Lesbarkeit
          </p>
        </footer>
      </div>
    </main>
  )
}
