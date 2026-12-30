import { AgentIncidentCard } from "@/components/swank/agent-incident-card"

export default function Demo() {
  return (
    <div className="flex w-full justify-center">
      <AgentIncidentCard
        defaultOpen
        className="max-w-sm"
        agent="Baton"
        title="Baton stopped sending refunds"
        errors={[1, 2, 1, 1, 2, 3, 18, 34, 46, 52, 58]}
        changedAt={5}
        change="New payment key"
        failures={[
          { text: "Refund 4817: key was refused", time: "2 min ago" },
          { text: "Refund 4809: key was refused", time: "9 min ago" },
        ]}
      />
    </div>
  )
}
