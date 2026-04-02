"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, Code2, Terminal, Cpu, Github, Mail, Twitter, Download } from "lucide-react"
import { useRef } from "react"

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex items-center relative overflow-hidden"
    >
      {/* Animated Background Grid */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(99,220,210,0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(99,220,210,0.2) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
        
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 -left-1/4 w-[700px] h-[700px] rounded-full bg-accent/30 blur-[150px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute bottom-0 -right-1/4 w-[600px] h-[600px] rounded-full bg-accent/20 blur-[120px]"
        />
      </div>

      {/* Content - Two Column Layout */}
      <motion.div style={{ y, opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr,auto] gap-16 lg:gap-24 items-center">
          {/* Left Column - Main Content */}
          <div className="space-y-8">
            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-accent font-mono text-sm tracking-wider"
            >
              Guten Tag, ich bin
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground"
            >
              Amine Radi
            </motion.h1>

            {/* Tagline */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl font-medium text-muted-foreground"
            >
              <span className="text-accent">IT-Enthusiast</span> mit Leidenschaft
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              Ich entwickle meine Fähigkeiten in der Informationstechnologie und strebe danach, 
              <span className="text-foreground font-medium"> moderne IT-Systeme</span>, 
              <span className="text-foreground font-medium"> Software</span> und 
              <span className="text-foreground font-medium"> digitale Prozesse</span> zu verstehen und zu optimieren.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <motion.a
                href="#about"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-lg font-medium transition-all hover:bg-accent/90 glow-accent"
              >
                <Code2 size={18} />
                Mehr erfahren
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-8 py-4 border border-border rounded-lg font-medium text-foreground transition-all hover:bg-secondary hover:border-accent/50"
              >
                <Mail size={18} />
                Kontakt
              </motion.a>
              <motion.a
                href="/cv-amine-radi.pdf"
                download="Lebenslauf-Amine-Radi.pdf"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-8 py-4 border border-accent/50 rounded-lg font-medium text-accent transition-all hover:bg-accent/10 hover:border-accent"
              >
                <Download size={18} />
                Lebenslauf
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center gap-4 pt-8"
            >
              <motion.a
                href="https://github.com/radi2040"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:border-accent hover:bg-accent/10 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-muted-foreground hover:text-accent" />
              </motion.a>
              <motion.a
                href="https://x.com/amineradi0"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:border-accent hover:bg-accent/10 transition-all"
                aria-label="X (Twitter)"
              >
                <Twitter className="w-5 h-5 text-muted-foreground hover:text-accent" />
              </motion.a>
              <motion.a
                href="mailto:ausbildung@amineradi.de"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:border-accent hover:bg-accent/10 transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-muted-foreground hover:text-accent" />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column - Navigation Links */}
          <motion.nav
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden lg:flex flex-col items-start gap-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-px bg-accent" />
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Navigation</span>
            </div>
            {[
              { name: "Über mich", href: "#about" },
              { name: "Erfahrung", href: "#experience" },
              { name: "Kompetenzen", href: "#cv" },
              { name: "Kontakt", href: "#contact" },
            ].map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="w-8 h-px bg-border group-hover:bg-accent group-hover:w-12 transition-all" />
                <span className="text-sm uppercase tracking-wider">{item.name}</span>
              </motion.a>
            ))}
          </motion.nav>
        </div>

        {/* Tech Icons Floating */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-8 text-muted-foreground/30"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Terminal size={32} />
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <Code2 size={32} />
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <Cpu size={32} />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs uppercase tracking-widest font-mono">Scroll</span>
          <ArrowDown size={16} className="text-accent" />
        </motion.div>
      </motion.div>
    </section>
  )
}
