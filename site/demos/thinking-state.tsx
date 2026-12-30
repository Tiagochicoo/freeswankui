import { Calculator, Globe, Scale } from "lucide-react"

import { ThinkingState } from "@/components/swank/thinking-state"

export default function Demo() {
  return (
    <ThinkingState
      className="min-h-72 max-w-md"
      steps={[
        { label: "Reading your question", detail: "You want a quiet place for twelve people in Lisbon." },
        { label: "Searching the web", icon: <Globe />, sources: ["City Guide", "Quiet Stays", "Tram Maps", "Local News"] },
        { label: "Comparing three areas", icon: <Scale />, detail: "Alfama is walkable. Belém is calm but far from the airport." },
        { label: "Checking prices for March", icon: <Calculator /> },
      ]}
    />
  )
}
