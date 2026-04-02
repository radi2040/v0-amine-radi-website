"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, Phone, MapPin, ArrowUpRight, Globe, Copy, Check } from "lucide-react"
import { useState } from "react"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "ausbildung@amineradi.de",
    href: "mailto:ausbildung@amineradi.de",
    copyable: true,
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "+49 157 75648435",
    href: "tel:+4915775648435",
    copyable: true,
  },
  {
    icon: MapPin,
    label: "Standort",
    value: "Sonnenblumenweg 15d, 65201 Wiesbaden",
    href: null,
    copyable: true,
  },
  {
    icon: Globe,
    label: "Website",
    value: "www.amineradi.de",
    href: "https://www.amineradi.de",
    copyable: false,
  },
]

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const handleCopy = async (text: string, index: number) => {
    await navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <section id="contact" className="py-32 px-6 relative bg-secondary/20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />
      </div>

      <div ref={ref} className="max-w-5xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent text-sm uppercase tracking-widest font-mono">
              Kontakt
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              {"Lassen Sie uns"}<br />
              <span className="text-accent">sprechen</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Ich freue mich über Ihre Nachricht. Ob Fragen zu meiner Person, 
              Ausbildungsmöglichkeiten oder einfach nur ein Austausch - ich bin 
              gespannt, von Ihnen zu hören.
            </p>

            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-accent/10 border border-accent/20"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent" />
              </span>
              <span className="text-sm text-accent font-medium">Offen für eine IT-Ausbildung</span>
            </motion.div>
          </motion.div>

          {/* Right - Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="group relative"
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-5 p-5 bg-card/50 border border-border rounded-xl hover:border-accent/50 hover:bg-card transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <item.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                      <p className="text-foreground font-medium group-hover:text-accent transition-colors">{item.value}</p>
                    </div>
                    {item.copyable && (
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          handleCopy(item.value, index)
                        }}
                        className="p-2 rounded-lg hover:bg-accent/10 transition-colors"
                        aria-label={`${item.value} kopieren`}
                      >
                        {copiedIndex === index ? (
                          <Check className="w-5 h-5 text-accent" />
                        ) : (
                          <Copy className="w-5 h-5 text-muted-foreground" />
                        )}
                      </button>
                    )}
                    {item.href.startsWith("http") && (
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                    )}
                  </a>
                ) : (
                  <div className="flex items-center gap-5 p-5 bg-card/50 border border-border rounded-xl">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                      <p className="text-foreground font-medium">{item.value}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Download CV */}
            <motion.a
              href="/documents/lebenslauf-amine-radi.pdf"
              download
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-3 w-full p-5 bg-accent text-accent-foreground rounded-xl font-medium hover:bg-accent/90 transition-all glow-accent mt-6"
            >
              <Mail className="w-5 h-5" />
              Lebenslauf herunterladen (PDF)
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
