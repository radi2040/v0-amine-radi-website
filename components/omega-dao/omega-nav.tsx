"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Home, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { name: "Übersicht", href: "/projekte/omega-dao" },
  { name: "Dashboard", href: "/projekte/omega-dao/dashboard" },
  { name: "Manifesto", href: "/projekte/omega-dao/manifesto" },
  { name: "Architektur", href: "/projekte/omega-dao/architecture" },
  { name: "Governance", href: "/projekte/omega-dao/governance" },
  { name: "Roadmap", href: "/projekte/omega-dao/roadmap" },
  { name: "Module", href: "/projekte/omega-dao/modules" },
]

const moreItems = [
  { name: "Infografik", href: "/projekte/omega-dao/infographic" },
  { name: "Civilization", href: "/projekte/omega-dao/civilization" },
  { name: "Smart Cities", href: "/projekte/omega-dao/smart-cities" },
  { name: "Swarm AI", href: "/projekte/omega-dao/swarm-ai" },
]

export function OmegaNav() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showMore, setShowMore] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isActive = (href: string) => pathname === href

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#07111c]/90 backdrop-blur-xl border-b border-cyan-500/10"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Back to Portfolio */}
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm hidden sm:inline">Portfolio</span>
            </Link>

            {/* Logo */}
            <Link href="/projekte/omega-dao" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-500/30 flex items-center justify-center">
                <span className="text-cyan-400 font-mono text-sm font-bold">Ω</span>
              </div>
              <span className="font-mono text-lg font-bold text-white tracking-tight">
                Omega<span className="text-cyan-400">DAO</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-1.5 text-xs font-mono rounded-md transition-all duration-300 ${
                    isActive(item.href)
                      ? "text-cyan-400 bg-cyan-500/10 border border-cyan-500/20"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="relative">
                <button
                  onClick={() => setShowMore(!showMore)}
                  className="px-3 py-1.5 text-xs font-mono rounded-md text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                >
                  Mehr...
                </button>
                <AnimatePresence>
                  {showMore && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-[#0a1628] border border-cyan-500/20 rounded-lg overflow-hidden shadow-xl"
                    >
                      {moreItems.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setShowMore(false)}
                          className={`block px-4 py-2 text-xs font-mono transition-all ${
                            isActive(item.href)
                              ? "text-cyan-400 bg-cyan-500/10"
                              : "text-gray-400 hover:text-white hover:bg-white/5"
                          }`}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-white rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#07111c]/98 backdrop-blur-xl lg:hidden pt-20"
          >
            <nav className="flex flex-col p-6 gap-2">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 py-3 text-gray-400 hover:text-cyan-400 transition-colors border-b border-white/10 mb-4"
              >
                <Home className="w-4 h-4" />
                <span className="text-sm">Zurück zum Portfolio</span>
              </Link>
              {[...navItems, ...moreItems].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`py-3 px-4 text-sm font-mono rounded-lg transition-all ${
                    isActive(item.href)
                      ? "text-cyan-400 bg-cyan-500/10 border border-cyan-500/20"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
