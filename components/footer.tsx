"use client"

import { motion } from "framer-motion"
import { Code2, Github, Twitter, Mail, ArrowUp } from "lucide-react"

const footerLinks = [
  { name: "Über mich", href: "#about" },
  { name: "Erfahrung", href: "#cv" },
  { name: "Ziele", href: "#vision" },
  { name: "Kontakt", href: "#contact" },
]

const socialLinks = [
  { icon: Github, href: "https://github.com/radi2040", label: "GitHub" },
  { icon: Twitter, href: "https://x.com/amineradi0", label: "X (Twitter)" },
  { icon: Mail, href: "mailto:ausbildung@amineradi.de", label: "Email" },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative border-t border-border bg-card/30">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 relative">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <Code2 className="w-5 h-5 text-accent" />
              </div>
              <span className="font-serif text-xl font-bold text-foreground">
                Amine Radi
              </span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              IT-Enthusiast mit Leidenschaft für moderne Technologien und digitale Lösungen. 
              Auf der Suche nach einer Ausbildung im IT-Bereich.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-muted-foreground hover:text-accent transition-colors text-sm"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Contact & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-sm font-medium text-foreground uppercase tracking-wider mb-4">
              Kontakt
            </h3>
            <div className="space-y-3 text-sm text-muted-foreground mb-6">
              <p>ausbildung@amineradi.de</p>
              <p>+49 157 75648435</p>
              <p>Wiesbaden, Deutschland</p>
            </div>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:border-accent hover:bg-accent/10 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-muted-foreground hover:text-accent" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-sm text-muted-foreground"
          >
            © {currentYear} Amine Radi. Alle Rechte vorbehalten.
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors group"
          >
            <span>Nach oben</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
