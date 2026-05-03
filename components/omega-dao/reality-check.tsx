"use client"

import { motion } from "framer-motion"
import { AlertCircle, CheckCircle2, Clock, Rocket } from "lucide-react"

export function RealityCheck() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-orange-500/5"
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZhYTAwIiBzdHJva2Utb3BhY2l0eT0iLjA1Ii8+PC9nPjwvc3ZnPg==')] opacity-30" />
      
      <div className="relative p-6 md:p-8">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
            <AlertCircle className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-amber-400 font-mono mb-1">
              Reality Check
            </h3>
            <p className="text-gray-400 text-sm">
              Omega DAO ist ein langfristiges Engineering- und Portfolio-Projekt.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-gray-300">Konzept + UI-Prototyp</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-gray-300">Architekturplanung</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-gray-300">Interaktive Demo-Daten</span>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span className="text-gray-300">Proposal-Erstellung & Voting-Logik</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span className="text-gray-300">API & Authentifizierung</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Rocket className="w-4 h-4 text-violet-400" />
              <span className="text-gray-300">KI-Layer & Blockchain-Sandbox</span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-amber-500/10">
          <p className="text-xs text-gray-500 leading-relaxed">
            Omega DAO ist kein fertiges Produkt, kein Investmentangebot, kein Token-Sale 
            und keine politische Organisation. Es ist ein technisches Portfolio-Projekt, 
            das strukturiertes Denken und Systemverständnis demonstriert.
          </p>
        </div>
      </div>
    </motion.div>
  )
}
