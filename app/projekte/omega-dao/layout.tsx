import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Omega DAO — Dezentrale Innovationsinfrastruktur | Amine Radi",
  description: "Omega DAO is a long-term engineering and portfolio project by Amine Radi exploring decentralized governance, AI-assisted coordination, swarm intelligence, blockchain infrastructure, smart cities and modular digital infrastructure.",
  keywords: ["Omega DAO", "Decentralized Governance", "Swarm Intelligence", "AI Coordination", "Smart Cities", "Blockchain", "Portfolio Project", "Fachinformatiker"],
}

export default function OmegaDaoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
