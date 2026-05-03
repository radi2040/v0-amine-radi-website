"use client"

import { motion } from "framer-motion"
import { OmegaNav } from "@/components/omega-dao/omega-nav"
import { Quote, Globe, Users, Shield, Lightbulb, Heart, Cpu, Scale } from "lucide-react"

const principles = [
  {
    icon: Globe,
    title: "Netzwerk-Zivilisation",
    content: "Die Zukunft gehört nicht isolierten Nationalstaaten, sondern vernetzten Gemeinschaften, die Grenzen überschreiten und gemeinsame Herausforderungen gemeinsam lösen.",
  },
  {
    icon: Users,
    title: "Kollektive Intelligenz",
    content: "Millionen von Köpfen können zusammen klüger sein als jede Elite - wenn die richtigen Strukturen existieren, um Wissen zu aggregieren und zu koordinieren.",
  },
  {
    icon: Shield,
    title: "Credible Neutrality",
    content: "Systeme müssen so gestaltet sein, dass sie keine Partei bevorzugen können. Regeln müssen für alle gleich gelten - unabhängig von Macht oder Status.",
  },
  {
    icon: Scale,
    title: "Public Goods",
    content: "Die wichtigsten Infrastrukturen sollten der Allgemeinheit gehören. Open Source, offene Standards, transparente Governance.",
  },
  {
    icon: Cpu,
    title: "KI als Werkzeug",
    content: "Künstliche Intelligenz verstärkt menschliche Koordination - sie ersetzt sie nicht. KI hilft uns, Komplexität zu navigieren und bessere Entscheidungen zu treffen.",
  },
  {
    icon: Heart,
    title: "Humanistische Werte",
    content: "Technologie dient dem Menschen. Effizienz ohne Menschlichkeit ist wertlos. Jedes System muss die Würde des Einzelnen respektieren.",
  },
]

const quotes = [
  {
    text: "Die großen Probleme unserer Zeit - Klimawandel, Pandemien, Ungleichheit - können nicht von einzelnen Nationen gelöst werden. Wir brauchen neue Formen der Koordination.",
    context: "Über globale Herausforderungen",
  },
  {
    text: "Dezentralisierung bedeutet nicht Chaos. Es bedeutet, dass Macht verteilt und Entscheidungen dort getroffen werden, wo das Wissen ist.",
    context: "Über Governance-Strukturen",
  },
  {
    text: "Eine Blockchain ist nicht nur eine Datenbank. Sie ist eine neue Form des institutionellen Designs - Regeln, die sich selbst durchsetzen.",
    context: "Über Technologie und Institutionen",
  },
]

export default function ManifestoPage() {
  return (
    <div className="min-h-screen bg-[#07111c] text-white">
      <OmegaNav />
      
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-0 w-[800px] h-[800px] bg-violet-500/5 rounded-full blur-[200px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px]" />
      </div>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-mono mb-8"
          >
            Die Vision
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-8"
          >
            Das Omega <span className="text-violet-400">Manifesto</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto"
          >
            Eine Reflexion über die Zukunft menschlicher Koordination, dezentrale Institutionen 
            und die Rolle von Technologie bei der Gestaltung einer gerechteren Welt.
          </motion.p>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-invert prose-lg max-w-none"
          >
            <p className="text-gray-300 leading-relaxed text-lg">
              Wir leben in einer Zeit des Umbruchs. Die Institutionen des 20. Jahrhunderts - 
              Nationalstaaten, hierarchische Unternehmen, zentralisierte Medien - stoßen an 
              ihre Grenzen. Gleichzeitig entstehen neue Möglichkeiten durch vernetzte Technologie, 
              offene Protokolle und dezentrale Koordination.
            </p>
            
            <p className="text-gray-300 leading-relaxed text-lg mt-6">
              Omega DAO ist der Versuch, diese Möglichkeiten zu erkunden. Nicht als fertiges 
              Produkt, sondern als lebendiges Experiment. Ein Rahmenwerk für kollektive 
              Intelligenz, das mit der Zeit wächst und sich anpasst.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quotes Section */}
      <section className="relative py-20 px-6 bg-gradient-to-b from-transparent via-violet-500/5 to-transparent">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {quotes.map((quote, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl border border-violet-500/20 bg-violet-500/5"
              >
                <Quote className="w-8 h-8 text-violet-400 mb-4" />
                <p className="text-gray-300 italic mb-4">&quot;{quote.text}&quot;</p>
                <p className="text-sm text-violet-400 font-mono">{quote.context}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 text-sm font-mono uppercase tracking-wider">Grundprinzipien</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">
              Die Säulen von <span className="text-cyan-400">Omega</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl border border-gray-800 bg-gray-900/30 hover:border-cyan-500/30 transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors">
                  <principle.icon className="w-7 h-7 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{principle.title}</h3>
                <p className="text-gray-400 leading-relaxed">{principle.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Future Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/10"
          >
            <Lightbulb className="w-12 h-12 text-cyan-400 mx-auto mb-8" />
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-6">
              Die Zukunft der Koordination
            </h2>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                Stellen wir uns eine Welt vor, in der globale Herausforderungen von 
                Netzwerken gelöst werden, nicht von einzelnen Institutionen. Wo jeder 
                Mensch Zugang zu den Werkzeugen hat, um mitzugestalten.
              </p>
              <p>
                Eine Welt, in der Transparenz der Standard ist, nicht die Ausnahme. 
                Wo Macht verteilt ist und Entscheidungen nachvollziehbar getroffen werden.
              </p>
              <p>
                Das ist keine Utopie. Es ist eine Richtung. Ein Kompass. Und Omega DAO 
                ist mein Beitrag zu dieser Reise - ein technisches Portfolio-Projekt, 
                das zeigt, wie diese Ideen in Software übersetzt werden können.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-gray-800">
        <div className="max-w-4xl mx-auto text-center text-gray-500 text-sm">
          <p>
            Dieses Manifesto ist ein lebendiges Dokument. Es entwickelt sich weiter, 
            genau wie die Ideen, die es beschreibt.
          </p>
        </div>
      </footer>
    </div>
  )
}
