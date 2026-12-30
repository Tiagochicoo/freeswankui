import { AgentHealthCard } from "@/components/swank/agent-health-card"

const slots = (bad: Record<number, number>) => Array.from({ length: 24 }, (_, i) => bad[i] ?? 100)
export default function Demo() {
  return (
    <AgentHealthCard
      className="w-full max-w-sm"
      defaultOpen
      slotLabel={(i) => (i === 23 ? "Now" : `${23 - i}h ago`)}
      agents={[
        { name: "Finch", response: "1.2s", slots: slots({ 6: 94 }) },
        { name: "Baton", response: "0.8s", slots: slots({ 14: 40, 15: 62, 16: 91 }) },
        { name: "Tally", response: "2.4s", slots: slots({ 20: 96 }) },
      ]}
    />
  )
}
