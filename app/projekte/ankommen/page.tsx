"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, ChevronDown, ChevronRight, Layers, Database, Code2, Cpu, Check, Play, Pause, RotateCcw } from "lucide-react"

// ==================== DATA ====================
const techStack = [
  {
    category: "Frontend",
    name: "React / Next.js",
    pill: "UI",
    color: "#66dbff",
    features: [
      "Komponentenbasierte Oberfläche für Upload, Dashboard, Fallansicht und Ergebnisdarstellung",
      "Geeignet für klare Trennung zwischen Layout, Logik und wiederverwendbaren UI-Bausteinen",
      "Besonders nützlich für formularlastige und statusabhängige Anwendungen",
    ],
    deepDive: "React ermöglicht es, die UI als Funktion des Zustands zu modellieren. Jede Statusänderung im Backend führt zu einer vorhersagbaren Aktualisierung der Oberfläche."
  },
  {
    category: "Backend",
    name: "Node.js + TypeScript",
    pill: "API",
    color: "#b8ff78",
    features: [
      "Typsichere Services für Dokumentanalyse, Fallverwaltung und Aktionslogik",
      "TypeScript reduziert Fehler an Schnittstellen und verbessert Wartbarkeit",
      "Gut geeignet für JSON-APIs, Worker-Prozesse und modulare Service-Schichten",
    ],
    deepDive: "TypeScript erzwingt Verträge zwischen Modulen. Fehler werden zur Compile-Zeit erkannt, nicht erst im Produktivbetrieb."
  },
  {
    category: "Application Server",
    name: "Fastify",
    pill: "HTTP",
    color: "#a286ff",
    features: [
      "Schlankes und schnelles Framework für strukturierte REST-Endpunkte",
      "Sehr gut für Validierung, Middleware und saubere Trennung von Request-Handling und Business-Logik",
      "Hilfreich, wenn man performante APIs mit klaren Contracts bauen möchte",
    ],
    deepDive: "Fastify nutzt JSON Schema für automatische Validierung und Serialisierung. Das macht APIs robuster und schneller."
  },
  {
    category: "Persistenz",
    name: "PostgreSQL",
    pill: "DB",
    color: "#ffc868",
    features: [
      "Relationale Speicherung für Benutzer, Fälle, Dokumente, Aktionen und extrahierte Daten",
      "Transaktionen und Constraints für stabile Datenkonsistenz",
      "Gut skalierbar, breit dokumentiert, bewährt in produktiven Anwendungen",
    ],
    deepDive: "PostgreSQL bietet ACID-Garantien und ermöglicht komplexe Abfragen. Ideal für Anwendungen, bei denen Datenintegrität kritisch ist."
  },
]

const architectureLayers = [
  {
    name: "1. Input Layer",
    desc: "Datei-Upload, MIME-Type-Prüfung, Größenkontrolle, Berechtigungsprüfung und Übergabe an den Storage-Service.",
    tags: ["Validation", "Upload", "Auth Check"],
    details: [
      "Multipart-Upload mit Streaming für große Dateien",
      "Sofortige MIME-Type-Validierung vor Speicherung",
      "Rate Limiting pro User zur Missbrauchsprävention",
      "Pre-signed URLs für direkten S3-Upload bei großen Dateien"
    ]
  },
  {
    name: "2. OCR & Normalization",
    desc: "Textextraktion aus Bild oder PDF, Bereinigung von OCR-Artefakten, Normalisierung von Datums- und Absatzstrukturen.",
    tags: ["OCR", "Parsing", "Cleanup"],
    details: [
      "Tesseract oder Cloud Vision für Textextraktion",
      "Bildvorverarbeitung: Deskew, Binarisierung, Rauschentfernung",
      "Regex-basierte Datumsextraktion mit Lokalisierung",
      "Absatzerkennung durch Whitespace-Analyse"
    ]
  },
  {
    name: "3. Analysis Service",
    desc: "Dokumenttyp, Institution, Frist und Risikostufe werden erkannt. Relevante Entitäten werden strukturiert extrahiert.",
    tags: ["Classification", "Entities", "Confidence"],
    details: [
      "LLM-gestützte Klassifikation mit Confidence-Scores",
      "Named Entity Recognition für Behörden, Daten, Beträge",
      "Regelbasierte Fristenerkennung aus Schlüsselwörtern",
      "Fallback-Logik bei niedriger Confidence"
    ]
  },
  {
    name: "4. Action Logic",
    desc: "Aus Analyse und Nutzerkontext werden To-dos, Prioritäten, Erklärungen und Antwortvorschläge abgeleitet.",
    tags: ["Business Logic", "Checklists", "Drafting"],
    details: [
      "Regelbasierte Priorisierung nach Fristdringlichkeit",
      "Template-System für Antwortschreiben",
      "Kontextabhängige Erklärungen für Laien",
      "Eskalationspfade bei kritischen Fristen"
    ]
  },
  {
    name: "5. Persistence Layer",
    desc: "Fälle, Dokumente, Aktionen, Entitäten und Statuswechsel werden in strukturierter Form gespeichert.",
    tags: ["PostgreSQL", "Versioning", "Audit"],
    details: [
      "Normalisiertes Datenbankschema mit Foreign Keys",
      "Soft Deletes für Audit-Compliance",
      "Optimistische Sperren für Concurrent Updates",
      "Automatische Timestamps für alle Entitäten"
    ]
  },
]

const dataModels = [
  { name: "users", fields: [{ n: "id", t: "uuid" }, { n: "email", t: "text" }, { n: "password_hash", t: "text" }, { n: "preferred_language", t: "text" }, { n: "city", t: "text" }], relations: ["cases (1:n)"], description: "Speichert Benutzerkonten mit Authentifizierung und Präferenzen." },
  { name: "cases", fields: [{ n: "id", t: "uuid" }, { n: "user_id", t: "fk" }, { n: "case_type", t: "text" }, { n: "status", t: "enum" }, { n: "deadline_at", t: "timestamp" }], relations: ["users (n:1)", "documents (1:n)", "actions (1:n)"], description: "Zentrale Entität für einen Vorgang mit Status-Lifecycle." },
  { name: "documents", fields: [{ n: "id", t: "uuid" }, { n: "case_id", t: "fk" }, { n: "storage_key", t: "text" }, { n: "ocr_text", t: "text" }, { n: "source_type", t: "enum" }], relations: ["cases (n:1)", "entities (1:n)"], description: "Hochgeladene Dokumente mit extrahiertem Text." },
  { name: "entities", fields: [{ n: "id", t: "uuid" }, { n: "document_id", t: "fk" }, { n: "entity_type", t: "text" }, { n: "entity_value", t: "text" }, { n: "confidence", t: "numeric" }], relations: ["documents (n:1)"], description: "Erkannte Entitäten wie Daten, Beträge, Behörden." },
  { name: "actions", fields: [{ n: "id", t: "uuid" }, { n: "case_id", t: "fk" }, { n: "action_type", t: "text" }, { n: "priority", t: "int" }, { n: "completed_at", t: "timestamp" }], relations: ["cases (n:1)"], description: "Generierte Aufgaben mit Priorität und Erledigt-Status." },
]

const apiEndpoints = [
  { method: "POST", path: "/api/documents", desc: "Upload von PDF oder Bilddatei. Rückgabe einer document_id und eines initialen Status.", category: "core", request: "multipart/form-data mit file", response: "{ document_id, status: 'uploaded' }" },
  { method: "POST", path: "/api/documents/{id}/analyze", desc: "Startet OCR, Parsing und Klassifikation für ein bestimmtes Dokument.", category: "core", request: "keine Payload erforderlich", response: "{ job_id, status: 'processing' }" },
  { method: "POST", path: "/api/cases", desc: "Erzeugt einen neuen Fall aus Dokument und Nutzerkontext.", category: "core", request: "{ document_id, user_context }", response: "{ case_id, status, deadline_at }" },
  { method: "GET", path: "/api/cases/{id}", desc: "Lädt Fall, Dokumente, erkannte Entitäten und offene Aktionen für die Detailseite.", category: "core", request: "Query: include=documents,entities,actions", response: "{ case, documents[], entities[], actions[] }" },
  { method: "POST", path: "/api/cases/{id}/actions/generate", desc: "Erzeugt priorisierte To-dos auf Basis des Fallstatus und der Analyseergebnisse.", category: "output", request: "{ regenerate?: boolean }", response: "{ actions[], generated_at }" },
  { method: "POST", path: "/api/letters/draft", desc: "Erstellt einen Entwurf für ein formelles Antwortschreiben.", category: "output", request: "{ case_id, template_type }", response: "{ draft_text, placeholders[] }" },
  { method: "POST", path: "/api/simulations", desc: "Erzeugt Gesprächsszenarien für Behörde, Krankenkasse oder Vermieter.", category: "output", request: "{ case_id, scenario_type }", response: "{ scenario, suggested_responses[] }" },
  { method: "PATCH", path: "/api/actions/{id}", desc: "Aktualisiert Status oder Priorität einer Aufgabe, zum Beispiel auf erledigt.", category: "output", request: "{ status?, priority? }", response: "{ action, updated_at }" },
]

const statusLogic = [
  { status: "uploaded", meaning: "Dokument wurde hochgeladen, aber noch nicht vollständig verarbeitet.", benefit: "Die UI kann sofort Feedback geben, auch wenn die Analyse noch läuft.", color: "#7d90aa" },
  { status: "parsed", meaning: "OCR und Textnormalisierung wurden abgeschlossen.", benefit: "Das Dokument ist jetzt bereit für fachliche Analyse.", color: "#66dbff" },
  { status: "classified", meaning: "Typ, Institution und Frist wurden erkannt.", benefit: "Weitere Services können auf strukturierten Daten aufbauen.", color: "#a286ff" },
  { status: "needs_review", meaning: "Das System ist unsicher oder es fehlen Informationen.", benefit: "Die Anwendung bleibt ehrlich und fordert manuelle Prüfung an.", color: "#ffc868" },
  { status: "actionable", meaning: "Konkrete Schritte wurden erfolgreich erzeugt.", benefit: "Der Nutzer kann sinnvoll weiterarbeiten, statt nur Text zu lesen.", color: "#b8ff78" },
  { status: "resolved", meaning: "Der Fall ist aus Sicht des Nutzers erledigt.", benefit: "Archivierung und spätere Nachvollziehbarkeit bleiben möglich.", color: "#6ff8a4" },
]

const aeReasons = [
  {
    title: "Frontend-Denken",
    icon: Layers,
    desc: "Die Anwendung muss Informationen so darstellen, dass Nutzer auch bei komplexen Fällen nicht den Überblick verlieren.",
    points: ["Formulare und Upload-Komponenten", "Statusanzeigen und Feedback", "Lesbare Ergebnisdarstellung"],
  },
  {
    title: "Backend-Denken",
    icon: Code2,
    desc: "Die Fachlogik darf nicht im Frontend verschwinden, sondern muss im Backend sauber gekapselt sein.",
    points: ["Services für Analyse und Aktionslogik", "Rollen und Zuständigkeiten pro Modul", "Saubere Schnittstellen zwischen Layers"],
  },
  {
    title: "Software-Qualität",
    icon: Cpu,
    desc: "Gerade bei sensiblen Inhalten ist gute Software nicht nur funktional, sondern auch vorsichtig und nachvollziehbar.",
    points: ["Tests für Statuslogik und Parser", "Validierte Eingaben", "Ehrlicher Umgang mit Unsicherheit"],
  },
]

const phases = [
  { n: "01", label: "Basis", title: "Projektgerüst", desc: "Frontend-Struktur, API-Grundlage, Authentifizierung und Basis-Datenmodell aufsetzen.", progress: 100 },
  { n: "02", label: "Dokumente", title: "Upload & OCR", desc: "Datei-Handling, Textgewinnung und Normalisierung als stabile Grundlage der Anwendung implementieren.", progress: 75 },
  { n: "03", label: "Fachlogik", title: "Analyse & Aktionen", desc: "Dokumentklassifikation, Fristenerkennung und Generierung der nächsten Schritte ergänzen.", progress: 40 },
  { n: "04", label: "Reife", title: "Tests & Betrieb", desc: "Monitoring, Fehlerbehandlung, Background Jobs und Qualitätsverbesserungen ergänzen.", progress: 10 },
]

const processingSteps = [
  { step: "Upload", desc: "Das Frontend übermittelt Bild oder PDF an das Backend. Die Datei wird validiert und im Storage abgelegt.", icon: "📤" },
  { step: "OCR", desc: "Der Text wird extrahiert. Falls nötig, wird das Bild vorher verbessert oder standardisiert.", icon: "🔍" },
  { step: "Parsing", desc: "Der Text wird bereinigt und in eine Form gebracht, die für Analyse und Extraktion geeignet ist.", icon: "📝" },
  { step: "Analyse", desc: "Das System erkennt Dokumenttyp, Behörde, Fristen und mögliche Handlungspunkte.", icon: "🧠" },
  { step: "Aktionslogik", desc: "Checklisten, Erklärungen und Entwürfe werden erzeugt und dem Nutzer strukturiert präsentiert.", icon: "✅" },
  { step: "Speicherung", desc: "Alle Ergebnisse werden einem Fall zugeordnet und für spätere Bearbeitung verfügbar gemacht.", icon: "💾" },
]

// ==================== INTERACTIVE COMPONENTS ====================

function TechStackCard({ tech, isExpanded, onToggle }: { tech: typeof techStack[0], isExpanded: boolean, onToggle: () => void }) {
  return (
    <motion.div
      layout
      onClick={onToggle}
      className="cursor-pointer p-5 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)] transition-all hover:border-white/[0.15] group"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-start justify-between gap-2 mb-4">
        <div>
          <p className="font-mono text-[11px] text-[#7d90aa] uppercase">{tech.category}</p>
          <h3 className="font-display text-xl font-bold tracking-[-0.03em] mt-1">{tech.name}</h3>
        </div>
        <div className="flex items-center gap-2">
          <span 
            className="px-2.5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.08em] border"
            style={{ 
              backgroundColor: `${tech.color}10`, 
              color: tech.color, 
              borderColor: `${tech.color}25` 
            }}
          >
            {tech.pill}
          </span>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-4 h-4 text-[#7d90aa] group-hover:text-[#66dbff]" />
          </motion.div>
        </div>
      </div>
      
      <ul className="space-y-2">
        {tech.features.map((feature, i) => (
          <li key={i} className="flex gap-2 text-sm text-[#b9c8dd]">
            <span className="text-[#b8ff78]">•</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-4 pt-4 border-t border-white/[0.08]">
              <p className="font-mono text-[10px] text-[#66dbff] uppercase tracking-[0.12em] mb-2">Deep Dive</p>
              <p className="text-sm text-[#eef5ff] leading-relaxed">{tech.deepDive}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function ExpandableArchitectureLayer({ layer, index, isExpanded, onToggle }: { 
  layer: typeof architectureLayers[0], 
  index: number, 
  isExpanded: boolean, 
  onToggle: () => void 
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      onClick={onToggle}
      className="relative cursor-pointer group"
    >
      <div className={`relative p-5 rounded-[20px] border transition-all ${
        isExpanded 
          ? 'border-[#66dbff]/30 bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 shadow-[0_0_30px_rgba(102,219,255,0.1)]' 
          : 'border-white/[0.07] bg-gradient-to-b from-white/[0.04] to-white/[0.02] hover:border-white/[0.12]'
      }`}>
        <div className="absolute top-0 bottom-0 left-0 w-1 rounded-l-[20px] bg-gradient-to-b from-[#66dbff] to-[#a286ff]" />
        
        <div className="flex items-start justify-between pl-3">
          <div className="flex-1">
            <h4 className="font-display text-xl font-bold tracking-[-0.03em] mb-1">{layer.name}</h4>
            <p className="text-[15px] text-[#b9c8dd] mb-3">{layer.desc}</p>
            <div className="flex flex-wrap gap-2">
              {layer.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1.5 rounded-full border border-white/[0.07] bg-white/[0.03] text-[#7d90aa] font-mono text-[11px]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.2 }}
            className="ml-3 mt-1"
          >
            <ChevronRight className="w-5 h-5 text-[#7d90aa] group-hover:text-[#66dbff]" />
          </motion.div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-4 pt-4 border-t border-white/[0.08] pl-3">
                <p className="font-mono text-[10px] text-[#66dbff] uppercase tracking-[0.12em] mb-3">Technische Details</p>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {layer.details.map((detail, i) => (
                    <li key={i} className="flex gap-2 text-sm text-[#b9c8dd]">
                      <span className="text-[#66dbff] font-mono">→</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

function InteractiveDataModel({ model, isSelected, onSelect }: { 
  model: typeof dataModels[0], 
  isSelected: boolean, 
  onSelect: () => void 
}) {
  return (
    <motion.div
      onClick={onSelect}
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.98 }}
      className={`cursor-pointer rounded-[24px] overflow-hidden transition-all ${
        isSelected 
          ? 'ring-2 ring-[#66dbff] shadow-[0_0_40px_rgba(102,219,255,0.2)]' 
          : 'hover:shadow-[0_0_30px_rgba(102,219,255,0.1)]'
      }`}
    >
      <div className="bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07]">
        <div className={`px-4 py-3 font-mono text-xs transition-colors ${
          isSelected ? 'bg-[#66dbff]/20 text-[#66dbff]' : 'bg-[#66dbff]/10 text-[#66dbff]'
        }`}>
          <div className="flex items-center gap-2">
            <Database className="w-3.5 h-3.5" />
            {model.name}
          </div>
        </div>
        <ul className="p-4 space-y-2">
          {model.fields.map((field) => (
            <li key={field.n} className="flex justify-between text-xs border-b border-white/[0.05] pb-2 last:border-0">
              <span className="font-mono text-[#b9c8dd]">{field.n}</span>
              <span className={`${field.t === 'fk' ? 'text-[#a286ff]' : 'text-[#7d90aa]'}`}>{field.t}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

function CollapsibleAPIEndpoint({ endpoint, isExpanded, onToggle }: { 
  endpoint: typeof apiEndpoints[0], 
  isExpanded: boolean, 
  onToggle: () => void 
}) {
  const methodColors: Record<string, string> = {
    GET: "#66dbff",
    POST: "#6ff8a4",
    PATCH: "#ffc868",
    PUT: "#a286ff",
    DELETE: "#ff7c88"
  }
  
  return (
    <motion.div
      layout
      onClick={onToggle}
      className="cursor-pointer border-b border-white/[0.06] last:border-0"
    >
      <div className="grid grid-cols-[80px_1fr_auto] gap-3 py-4 items-start group">
        <span 
          className="inline-flex justify-center px-3 py-1.5 rounded-[10px] font-mono text-[11px] font-bold border"
          style={{ 
            backgroundColor: `${methodColors[endpoint.method]}10`, 
            color: methodColors[endpoint.method],
            borderColor: `${methodColors[endpoint.method]}25`
          }}
        >
          {endpoint.method}
        </span>
        <div>
          <code className="font-mono text-xs text-[#eef5ff]">{endpoint.path}</code>
          <p className="text-sm text-[#7d90aa] mt-1">{endpoint.desc}</p>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-[#7d90aa] group-hover:text-[#66dbff]" />
        </motion.div>
      </div>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pb-4 pl-[92px] grid sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-[12px] bg-white/[0.03] border border-white/[0.06]">
                <p className="font-mono text-[10px] text-[#66dbff] uppercase tracking-[0.1em] mb-1">Request</p>
                <code className="text-xs text-[#b9c8dd]">{endpoint.request}</code>
              </div>
              <div className="p-3 rounded-[12px] bg-white/[0.03] border border-white/[0.06]">
                <p className="font-mono text-[10px] text-[#b8ff78] uppercase tracking-[0.1em] mb-1">Response</p>
                <code className="text-xs text-[#b9c8dd]">{endpoint.response}</code>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function AnimatedStatusFlow() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useState(() => {
    if (!isPlaying) return
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % statusLogic.length)
    }, 2500)
    return () => clearInterval(interval)
  })

  return (
    <div className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.12em]">Status-Lebenszyklus</h3>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4 text-[#66dbff]" /> : <Play className="w-4 h-4 text-[#66dbff]" />}
          </button>
          <button 
            onClick={() => setActiveIndex(0)}
            className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] transition-colors"
          >
            <RotateCcw className="w-4 h-4 text-[#7d90aa]" />
          </button>
        </div>
      </div>

      {/* Flow Visualization */}
      <div className="flex items-center justify-between mb-6 overflow-x-auto pb-2">
        {statusLogic.map((status, index) => (
          <div key={status.status} className="flex items-center">
            <motion.button
              onClick={() => setActiveIndex(index)}
              animate={{
                scale: index === activeIndex ? 1.1 : 1,
                opacity: index <= activeIndex ? 1 : 0.4
              }}
              className="relative"
            >
              <div 
                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                  index === activeIndex 
                    ? 'shadow-[0_0_20px_rgba(102,219,255,0.4)]' 
                    : ''
                }`}
                style={{ 
                  borderColor: index <= activeIndex ? status.color : '#2a3a4d',
                  backgroundColor: index < activeIndex ? status.color : 'transparent'
                }}
              >
                {index < activeIndex ? (
                  <Check className="w-4 h-4 text-[#07111c]" />
                ) : (
                  <span className="font-mono text-xs" style={{ color: index === activeIndex ? status.color : '#7d90aa' }}>
                    {index + 1}
                  </span>
                )}
              </div>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono text-[9px] whitespace-nowrap" style={{ color: index === activeIndex ? status.color : '#7d90aa' }}>
                {status.status}
              </span>
            </motion.button>
            {index < statusLogic.length - 1 && (
              <div className="w-8 h-0.5 mx-1" style={{ backgroundColor: index < activeIndex ? statusLogic[index + 1].color : '#2a3a4d' }} />
            )}
          </div>
        ))}
      </div>

      {/* Active Status Details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="mt-10 p-4 rounded-[16px] border"
          style={{ 
            backgroundColor: `${statusLogic[activeIndex].color}08`,
            borderColor: `${statusLogic[activeIndex].color}20`
          }}
        >
          <div className="flex items-start gap-3">
            <div 
              className="w-3 h-3 rounded-full mt-1.5 flex-shrink-0"
              style={{ backgroundColor: statusLogic[activeIndex].color }}
            />
            <div>
              <h4 className="font-semibold text-[#eef5ff] mb-1">{statusLogic[activeIndex].status}</h4>
              <p className="text-sm text-[#b9c8dd] mb-2">{statusLogic[activeIndex].meaning}</p>
              <p className="text-sm text-[#7d90aa]">
                <span className="text-[#66dbff]">Nutzen:</span> {statusLogic[activeIndex].benefit}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function InteractiveProcessingFlow() {
  const [activeStep, setActiveStep] = useState<number | null>(null)

  return (
    <div className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]">
      <h3 className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.12em] mb-5">Verarbeitungskette</h3>
      <div className="space-y-1">
        {processingSteps.map((item, index) => (
          <div key={item.step}>
            <motion.div 
              onHoverStart={() => setActiveStep(index)}
              onHoverEnd={() => setActiveStep(null)}
              whileHover={{ x: 8 }}
              className={`p-4 rounded-[18px] border transition-all cursor-pointer ${
                activeStep === index 
                  ? 'border-[#66dbff]/30 bg-[#66dbff]/5' 
                  : 'border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.05]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="font-semibold text-[#eef5ff]">{item.step}</p>
                  <AnimatePresence>
                    {activeStep === index && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-sm text-[#7d90aa] mt-1"
                      >
                        {item.desc}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
            {index < processingSteps.length - 1 && (
              <motion.p 
                className="font-mono text-center py-1.5"
                animate={{ color: activeStep === index ? '#66dbff' : '#3a4d60' }}
              >
                ↓
              </motion.p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ==================== MAIN PAGE ====================
export default function AnkommenProjectPage() {
  const [activeTab, setActiveTab] = useState<"stack" | "architektur" | "datenmodell" | "api" | "ae">("stack")
  const [expandedTech, setExpandedTech] = useState<number | null>(null)
  const [expandedLayers, setExpandedLayers] = useState<number[]>([])
  const [selectedModel, setSelectedModel] = useState<number | null>(null)
  const [expandedEndpoints, setExpandedEndpoints] = useState<number[]>([])

  const toggleLayer = (index: number) => {
    setExpandedLayers(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    )
  }

  const toggleEndpoint = (index: number) => {
    setExpandedEndpoints(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    )
  }

  const tabs = [
    { id: "stack", label: "Stack", icon: Layers },
    { id: "architektur", label: "Architektur", icon: Code2 },
    { id: "datenmodell", label: "Datenmodell", icon: Database },
    { id: "api", label: "API", icon: Cpu },
    { id: "ae", label: "AE-Bezug", icon: Check },
  ] as const

  return (
    <main className="min-h-screen bg-[#07111c] text-[#eef5ff] antialiased">
      {/* Gradient Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-[12%] w-[600px] h-[600px] bg-[#66dbff]/10 rounded-full blur-[200px]" />
        <div className="absolute top-[10%] right-[16%] w-[500px] h-[500px] bg-[#a286ff]/10 rounded-full blur-[200px]" />
        <div className="absolute bottom-[20%] left-[30%] w-[400px] h-[400px] bg-[#b8ff78]/5 rounded-full blur-[200px]" />
      </div>

      {/* Noise Texture */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#07111c]/80 border-b border-white/[0.06]">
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
                transition={{ duration: 0.5, delay: 0.3 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3"
              >
                {[
                  { value: "React", label: "UI & State" },
                  { value: "TypeScript", label: "Typsicherheit" },
                  { value: "Fastify", label: "API Layer" },
                  { value: "PostgreSQL", label: "Relationale Daten" },
                ].map((stat) => (
                  <motion.div 
                    key={stat.label} 
                    className="p-4 rounded-[20px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    <p className="font-display text-2xl font-bold tracking-[-0.04em]">{stat.value}</p>
                    <p className="mt-1 font-mono text-[11px] text-[#7d90aa] uppercase tracking-[0.08em]">{stat.label}</p>
                  </motion.div>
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

        {/* Interactive Tab Navigation */}
        <section className="py-10">
          <div className="sticky top-[73px] z-40 -mx-4 px-4 sm:-mx-6 sm:px-6 py-4 backdrop-blur-xl bg-[#07111c]/80 border-b border-white/[0.06]">
            <div className="flex gap-2 overflow-x-auto pb-2 -mb-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-2 px-5 py-3 rounded-[16px] font-medium text-sm whitespace-nowrap transition-all ${
                      activeTab === tab.id
                        ? 'bg-[#66dbff] text-[#07111c] shadow-[0_8px_24px_rgba(102,219,255,0.3)]'
                        : 'bg-white/[0.05] text-[#b9c8dd] hover:bg-white/[0.08] border border-white/[0.06]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </motion.button>
                )
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* Stack Tab */}
            {activeTab === "stack" && (
              <motion.div
                key="stack"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="pt-8"
              >
                <div className="mb-6">
                  <span className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.14em]">Technologie-Stack</span>
                  <h2 className="font-display text-[clamp(28px,4.4vw,48px)] leading-[0.98] tracking-[-0.045em] mt-3">
                    Die eingesetzten Technologien und ihr konkreter Nutzen in der Anwendung.
                  </h2>
                  <p className="mt-4 text-[17px] text-[#b9c8dd] max-w-[900px]">
                    Klicke auf eine Karte, um weitere technische Details zu sehen.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {techStack.map((tech, index) => (
                    <TechStackCard
                      key={tech.name}
                      tech={tech}
                      isExpanded={expandedTech === index}
                      onToggle={() => setExpandedTech(expandedTech === index ? null : index)}
                    />
                  ))}
                </div>

                {/* Supplementary Infrastructure */}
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
              </motion.div>
            )}

            {/* Architecture Tab */}
            {activeTab === "architektur" && (
              <motion.div
                key="architektur"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="pt-8"
              >
                <div className="mb-6">
                  <span className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.14em]">Architektur</span>
                  <h2 className="font-display text-[clamp(28px,4.4vw,48px)] leading-[0.98] tracking-[-0.045em] mt-3">
                    Von der Benutzereingabe bis zur fachlich sinnvollen Ausgabe.
                  </h2>
                  <p className="mt-4 text-[17px] text-[#b9c8dd] max-w-[900px]">
                    Klicke auf eine Schicht, um technische Implementierungsdetails zu sehen.
                  </p>
                </div>

                <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-5">
                  <div className="space-y-3">
                    {architectureLayers.map((layer, index) => (
                      <ExpandableArchitectureLayer
                        key={layer.name}
                        layer={layer}
                        index={index}
                        isExpanded={expandedLayers.includes(index)}
                        onToggle={() => toggleLayer(index)}
                      />
                    ))}
                  </div>

                  <InteractiveProcessingFlow />
                </div>
              </motion.div>
            )}

            {/* Data Model Tab */}
            {activeTab === "datenmodell" && (
              <motion.div
                key="datenmodell"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="pt-8"
              >
                <div className="mb-6">
                  <span className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.14em]">Datenmodell</span>
                  <h2 className="font-display text-[clamp(28px,4.4vw,48px)] leading-[0.98] tracking-[-0.045em] mt-3">
                    Eine Anwendung wird erst wartbar, wenn die Daten sauber strukturiert sind.
                  </h2>
                  <p className="mt-4 text-[17px] text-[#b9c8dd] max-w-[900px]">
                    Klicke auf eine Tabelle, um Details und Beziehungen zu sehen.
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {dataModels.map((model, index) => (
                    <InteractiveDataModel
                      key={model.name}
                      model={model}
                      isSelected={selectedModel === index}
                      onSelect={() => setSelectedModel(selectedModel === index ? null : index)}
                    />
                  ))}
                </div>

                {/* Selected Model Details */}
                <AnimatePresence>
                  {selectedModel !== null && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-5 overflow-hidden"
                    >
                      <div className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-[#66dbff]/20 shadow-[0_0_40px_rgba(102,219,255,0.1)]">
                        <div className="flex items-center gap-3 mb-4">
                          <Database className="w-5 h-5 text-[#66dbff]" />
                          <h3 className="font-display text-xl font-bold">{dataModels[selectedModel].name}</h3>
                        </div>
                        <p className="text-[#b9c8dd] mb-4">{dataModels[selectedModel].description}</p>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="p-4 rounded-[16px] bg-white/[0.03] border border-white/[0.06]">
                            <p className="font-mono text-[10px] text-[#66dbff] uppercase tracking-[0.1em] mb-2">Beziehungen</p>
                            <ul className="space-y-1">
                              {dataModels[selectedModel].relations.map((rel) => (
                                <li key={rel} className="text-sm text-[#b9c8dd] flex gap-2">
                                  <span className="text-[#a286ff]">→</span>
                                  {rel}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="p-4 rounded-[16px] bg-white/[0.03] border border-white/[0.06]">
                            <p className="font-mono text-[10px] text-[#b8ff78] uppercase tracking-[0.1em] mb-2">Felder</p>
                            <div className="flex flex-wrap gap-2">
                              {dataModels[selectedModel].fields.map((field) => (
                                <span 
                                  key={field.n} 
                                  className={`px-2 py-1 rounded-md font-mono text-xs ${
                                    field.t === 'fk' 
                                      ? 'bg-[#a286ff]/10 text-[#a286ff] border border-[#a286ff]/20' 
                                      : 'bg-white/[0.05] text-[#7d90aa]'
                                  }`}
                                >
                                  {field.n}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Status Flow */}
                <div className="mt-8">
                  <h3 className="font-display text-2xl font-bold tracking-[-0.03em] mb-4">Status-Lebenszyklus</h3>
                  <AnimatedStatusFlow />
                </div>
              </motion.div>
            )}

            {/* API Tab */}
            {activeTab === "api" && (
              <motion.div
                key="api"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="pt-8"
              >
                <div className="mb-6">
                  <span className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.14em]">API-Schnittstellen</span>
                  <h2 className="font-display text-[clamp(28px,4.4vw,48px)] leading-[0.98] tracking-[-0.045em] mt-3">
                    Die Anwendung lebt davon, dass ihre Schnittstellen klar und ruhig gestaltet sind.
                  </h2>
                  <p className="mt-4 text-[17px] text-[#b9c8dd] max-w-[900px]">
                    Klicke auf einen Endpoint, um Request/Response-Details zu sehen.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  {/* Core Endpoints */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
                  >
                    <h3 className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.12em] mb-5">Kern-Endpoints</h3>
                    {apiEndpoints.filter(e => e.category === "core").map((endpoint, index) => (
                      <CollapsibleAPIEndpoint
                        key={endpoint.path}
                        endpoint={endpoint}
                        isExpanded={expandedEndpoints.includes(index)}
                        onToggle={() => toggleEndpoint(index)}
                      />
                    ))}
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
                    {apiEndpoints.filter(e => e.category === "output").map((endpoint, index) => (
                      <CollapsibleAPIEndpoint
                        key={endpoint.path}
                        endpoint={endpoint}
                        isExpanded={expandedEndpoints.includes(index + 4)}
                        onToggle={() => toggleEndpoint(index + 4)}
                      />
                    ))}
                  </motion.div>
                </div>

                {/* API Explanation */}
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
              </motion.div>
            )}

            {/* AE Tab */}
            {activeTab === "ae" && (
              <motion.div
                key="ae"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="pt-8"
              >
                <div className="mb-6">
                  <span className="font-mono text-[#66dbff] text-xs uppercase tracking-[0.14em]">Bezug zu Fachinformatik Anwendungsentwicklung</span>
                  <h2 className="font-display text-[clamp(28px,4.4vw,48px)] leading-[0.98] tracking-[-0.045em] mt-3">
                    Warum dieses Projekt gut zu Anwendungsentwicklung passt.
                  </h2>
                  <p className="mt-4 text-[17px] text-[#b9c8dd] max-w-[900px]">
                    An diesem Projekt gefällt mir besonders, dass es fast alle Teile moderner Anwendungsentwicklung berührt:
                    Benutzeroberflächen, API-Design, Datenmodellierung, Validierung, asynchrone Prozesse,
                    Fehlerbehandlung und die Frage, wie fachliche Anforderungen in sauberen Code übersetzt werden.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {aeReasons.map((reason, index) => {
                    const Icon = reason.icon
                    return (
                      <motion.div
                        key={reason.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02, y: -4 }}
                        className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)] group cursor-pointer"
                      >
                        <div className="w-10 h-10 rounded-[12px] bg-[#66dbff]/10 border border-[#66dbff]/20 flex items-center justify-center mb-4 group-hover:bg-[#66dbff]/20 transition-colors">
                          <Icon className="w-5 h-5 text-[#66dbff]" />
                        </div>
                        <h3 className="font-display text-xl font-bold tracking-[-0.03em] mb-3">{reason.title}</h3>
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
                    )
                  })}
                </div>

                {/* Phases */}
                <div className="mt-10">
                  <h3 className="font-display text-2xl font-bold tracking-[-0.03em] mb-5">Entwicklungsphasen</h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {phases.map((phase, index) => (
                      <motion.div
                        key={phase.n}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -4 }}
                        className="p-6 rounded-[24px] bg-gradient-to-b from-[#121f30]/95 to-[#0d1826]/95 border border-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_24px_70px_rgba(0,0,0,0.28)]"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-mono text-[#66dbff] text-xs">Phase {phase.n}</span>
                          <span className="font-mono text-[#7d90aa] text-[11px]">{phase.label}</span>
                        </div>
                        <h4 className="font-display text-xl font-bold tracking-[-0.03em] mb-2">{phase.title}</h4>
                        <p className="text-[#b9c8dd] text-sm mb-4">{phase.desc}</p>
                        
                        {/* Progress Bar */}
                        <div className="mt-auto">
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-[#7d90aa]">Fortschritt</span>
                            <span className="text-[#66dbff] font-mono">{phase.progress}%</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                            <motion.div 
                              className="h-full rounded-full bg-gradient-to-r from-[#66dbff] to-[#a286ff]"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${phase.progress}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: index * 0.1 }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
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
            Ankommen — Interaktive Projektseite für Fachinformatik Anwendungsentwicklung · Fokus auf Softwarearchitektur, API-Design, Datenmodell und technische Lesbarkeit
          </p>
        </footer>
      </div>
    </main>
  )
}
