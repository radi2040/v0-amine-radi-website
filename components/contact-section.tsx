"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, ArrowUpRight, Linkedin, Twitter } from "lucide-react"

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="py-32 px-6 relative bg-secondary/20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div ref={ref} className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-accent text-sm uppercase tracking-widest font-medium">
            Kontakt
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
            {"Kontaktieren Sie mich"}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-12">
            Ich freue mich über Ihre Nachricht. Für Fragen oder weitere Informationen 
            stehe ich gerne zur Verfügung.
          </p>

          {/* Email CTA */}
          <motion.a
            href="mailto:amine@radi.de"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-4 px-8 py-6 bg-card border border-border rounded-2xl hover:border-accent/50 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <Mail className="w-7 h-7 text-accent" />
            </div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground mb-1">Email</p>
              <p className="text-xl font-medium text-foreground group-hover:text-accent transition-colors">
                amine@radi.de
              </p>
            </div>
            <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors ml-4" />
          </motion.a>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center justify-center gap-4 mt-12"
          >
            <motion.a
              href="#"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-accent hover:bg-accent/10 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 text-muted-foreground hover:text-accent" />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-accent hover:bg-accent/10 transition-all"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5 text-muted-foreground hover:text-accent" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
