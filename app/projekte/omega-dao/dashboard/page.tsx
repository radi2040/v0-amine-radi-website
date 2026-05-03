"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Vote, Users, Activity, Cpu, CheckCircle2, XCircle, 
  MinusCircle, TrendingUp, Clock, AlertCircle, Zap,
  Brain, FileText, ChevronRight, RefreshCw
} from "lucide-react"
import { OmegaNav } from "@/components/omega-dao/omega-nav"

interface Proposal {
  id: number
  title: string
  description: string
  category: string
  status: "active" | "passed" | "rejected"
  votes: { yes: number; no: number; abstain: number }
  quorum: number
  deadline: string
  aiSummary: string
}

const initialProposals: Proposal[] = [
  {
    id: 1,
    title: "Community Education Fund",
    description: "Einrichtung eines Bildungsfonds für technische Workshops und Lernressourcen.",
    category: "Public Goods",
    status: "active",
    votes: { yes: 847, no: 234, abstain: 89 },
    quorum: 1000,
    deadline: "3 Tage",
    aiSummary: "Positiver Community-Impact. Niedrige Risiken. Empfehlung: Unterstützen mit klaren Milestones.",
  },
  {
    id: 2,
    title: "Infrastructure Upgrade v2.0",
    description: "Verbesserung der Systemperformance und Einführung neuer API-Endpunkte.",
    category: "Infrastructure",
    status: "active",
    votes: { yes: 623, no: 156, abstain: 45 },
    quorum: 800,
    deadline: "5 Tage",
    aiSummary: "Technisch solide. Moderate Kosten. Empfehlung: Prüfung der Backward-Compatibility.",
  },
  {
    id: 3,
    title: "Governance Token Distribution",
    description: "Fairere Verteilung von Stimmrechten basierend auf Contribution-Metriken.",
    category: "Governance",
    status: "active",
    votes: { yes: 412, no: 389, abstain: 178 },
    quorum: 1200,
    deadline: "7 Tage",
    aiSummary: "Kontrovers. Potenzielle Zentralisierungsrisiken. Empfehlung: Weitere Diskussion notwendig.",
  },
]

const systemEvents = [
  { time: "14:32", event: "Neuer Proposal eingereicht", type: "info" },
  { time: "14:28", event: "Voting abgeschlossen: #DAO-042", type: "success" },
  { time: "14:15", event: "AI-Analyse gestartet", type: "info" },
  { time: "14:02", event: "Quorum erreicht: Community Fund", type: "success" },
  { time: "13:45", event: "Sicherheitswarnung: Ungewöhnliche Aktivität", type: "warning" },
]

const moduleStatus = [
  { name: "Governance Engine", status: "online", health: 98 },
  { name: "AI Coordinator", status: "online", health: 94 },
  { name: "Knowledge Base", status: "online", health: 99 },
  { name: "Voting System", status: "online", health: 97 },
  { name: "Transparency Log", status: "syncing", health: 86 },
]

export default function DashboardPage() {
  const [proposals, setProposals] = useState<Proposal[]>(initialProposals)
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null)
  const [totalMembers] = useState(2847)
  const [activeVoters, setActiveVoters] = useState(1423)
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveVoters(prev => prev + Math.floor(Math.random() * 5) - 2)
      setProposals(prev => prev.map(p => ({
        ...p,
        votes: {
          yes: p.votes.yes + Math.floor(Math.random() * 3),
          no: p.votes.no + Math.floor(Math.random() * 2),
          abstain: p.votes.abstain + Math.floor(Math.random() * 1),
        }
      })))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleVote = (proposalId: number, voteType: "yes" | "no" | "abstain") => {
    setProposals(prev => prev.map(p => {
      if (p.id === proposalId) {
        return {
          ...p,
          votes: {
            ...p.votes,
            [voteType]: p.votes[voteType] + 1
          }
        }
      }
      return p
    }))
  }

  const refreshData = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1500)
  }

  const getVotePercentage = (proposal: Proposal) => {
    const total = proposal.votes.yes + proposal.votes.no + proposal.votes.abstain
    return {
      yes: Math.round((proposal.votes.yes / total) * 100),
      no: Math.round((proposal.votes.no / total) * 100),
      abstain: Math.round((proposal.votes.abstain / total) * 100),
    }
  }

  const getQuorumProgress = (proposal: Proposal) => {
    const total = proposal.votes.yes + proposal.votes.no + proposal.votes.abstain
    return Math.min((total / proposal.quorum) * 100, 100)
  }

  return (
    <div className="min-h-screen bg-[#07111c] text-white">
      <OmegaNav />
      
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-[150px]" />
      </div>

      <main className="relative pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Governance <span className="text-cyan-400">Dashboard</span>
              </h1>
              <p className="text-gray-400">
                Interaktiver Simulator für dezentrale Entscheidungsfindung
              </p>
            </div>
            <button
              onClick={refreshData}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 transition-all ${isRefreshing ? "animate-pulse" : ""}`}
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
              Aktualisieren
            </button>
          </div>

          {/* Demo Notice */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 rounded-xl border border-amber-500/20 bg-amber-500/5"
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
              <p className="text-sm text-gray-300">
                <span className="text-amber-400 font-medium">Demo-Modus:</span> Alle Daten sind simuliert. 
                Votes werden lokal gespeichert und aktualisieren sich automatisch.
              </p>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Mitglieder", value: totalMembers.toLocaleString(), icon: Users, color: "cyan" },
              { label: "Aktive Voter", value: activeVoters.toLocaleString(), icon: Vote, color: "emerald" },
              { label: "Proposals", value: proposals.length, icon: FileText, color: "violet" },
              { label: "AI-Analysen", value: "12", icon: Brain, color: "amber" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl border border-gray-800 bg-gray-900/30"
              >
                <div className="flex items-center justify-between mb-4">
                  <stat.icon className={`w-5 h-5 text-${stat.color}-400`} />
                  <span className="text-xs font-mono text-gray-500 uppercase">{stat.label}</span>
                </div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Proposals List */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Vote className="w-5 h-5 text-cyan-400" />
                Aktive Proposals
              </h2>

              {proposals.map((proposal) => {
                const percentages = getVotePercentage(proposal)
                const quorumProgress = getQuorumProgress(proposal)

                return (
                  <motion.div
                    key={proposal.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 rounded-2xl border border-gray-800 bg-gray-900/30 hover:border-cyan-500/30 transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="inline-block px-2 py-1 text-xs font-mono rounded bg-cyan-500/10 text-cyan-400 mb-2">
                          {proposal.category}
                        </span>
                        <h3 className="text-lg font-bold text-white">{proposal.title}</h3>
                        <p className="text-gray-400 text-sm mt-1">{proposal.description}</p>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Clock className="w-4 h-4" />
                        {proposal.deadline}
                      </div>
                    </div>

                    {/* AI Summary */}
                    <div className="p-3 rounded-lg bg-violet-500/5 border border-violet-500/20 mb-4">
                      <div className="flex items-center gap-2 mb-1">
                        <Brain className="w-4 h-4 text-violet-400" />
                        <span className="text-xs font-mono text-violet-400">AI-Analyse</span>
                      </div>
                      <p className="text-sm text-gray-300">{proposal.aiSummary}</p>
                    </div>

                    {/* Vote Bars */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-emerald-400 w-16">Ja ({percentages.yes}%)</span>
                        <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentages.yes}%` }}
                            className="h-full bg-emerald-500"
                          />
                        </div>
                        <span className="text-xs text-gray-500 w-12 text-right">{proposal.votes.yes}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-red-400 w-16">Nein ({percentages.no}%)</span>
                        <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentages.no}%` }}
                            className="h-full bg-red-500"
                          />
                        </div>
                        <span className="text-xs text-gray-500 w-12 text-right">{proposal.votes.no}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-400 w-16">Enth. ({percentages.abstain}%)</span>
                        <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentages.abstain}%` }}
                            className="h-full bg-gray-600"
                          />
                        </div>
                        <span className="text-xs text-gray-500 w-12 text-right">{proposal.votes.abstain}</span>
                      </div>
                    </div>

                    {/* Quorum Progress */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-gray-500">Quorum</span>
                        <span className={quorumProgress >= 100 ? "text-emerald-400" : "text-gray-400"}>
                          {Math.round(quorumProgress)}%
                        </span>
                      </div>
                      <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${quorumProgress}%` }}
                          className={`h-full ${quorumProgress >= 100 ? "bg-emerald-500" : "bg-cyan-500"}`}
                        />
                      </div>
                    </div>

                    {/* Vote Buttons */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleVote(proposal.id, "yes")}
                        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 transition-all"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Ja
                      </button>
                      <button
                        onClick={() => handleVote(proposal.id, "no")}
                        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all"
                      >
                        <XCircle className="w-4 h-4" />
                        Nein
                      </button>
                      <button
                        onClick={() => handleVote(proposal.id, "abstain")}
                        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-700 text-gray-400 hover:bg-gray-800 transition-all"
                      >
                        <MinusCircle className="w-4 h-4" />
                        Enthalten
                      </button>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Module Status */}
              <div className="p-6 rounded-2xl border border-gray-800 bg-gray-900/30">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-cyan-400" />
                  System Status
                </h3>
                <div className="space-y-3">
                  {moduleStatus.map((module) => (
                    <div key={module.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${module.status === "online" ? "bg-emerald-400" : "bg-amber-400 animate-pulse"}`} />
                        <span className="text-sm text-gray-300">{module.name}</span>
                      </div>
                      <span className={`text-xs font-mono ${module.health > 90 ? "text-emerald-400" : "text-amber-400"}`}>
                        {module.health}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Event Log */}
              <div className="p-6 rounded-2xl border border-gray-800 bg-gray-900/30">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-cyan-400" />
                  Event Log
                </h3>
                <div className="space-y-3">
                  {systemEvents.map((event, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="text-xs text-gray-500 font-mono w-12">{event.time}</span>
                      <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                        event.type === "success" ? "bg-emerald-400" :
                        event.type === "warning" ? "bg-amber-400" : "bg-cyan-400"
                      }`} />
                      <span className="text-sm text-gray-400">{event.event}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Feed */}
              <div className="p-6 rounded-2xl border border-violet-500/20 bg-violet-500/5">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-violet-400" />
                  AI Coordination
                </h3>
                <div className="space-y-3 text-sm text-gray-400">
                  <p className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
                    Analysiere Proposal #3: Governance Token Distribution...
                  </p>
                  <p className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    Voting-Trend für #1 zeigt klare Mehrheit.
                  </p>
                  <p className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    Warnung: Niedrige Beteiligung bei #2.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
