import { AgentGroup } from "@/components/swank/agent-group"

export default function Demo() {
  return (
    <div className="flex min-h-56 w-full flex-col items-center gap-3">
      <AgentGroup
        defaultOpen
        lead="Beacon"
        members={[
          { name: "Scout", job: "Find late parcels", working: true },
          { name: "Quill", job: "Write to customers", working: true },
          { name: "Tally", job: "Add up the refunds" },
        ]}
        message={{ from: "Scout", text: "Four parcels are stuck in Porto." }}
      />
      <AgentGroup
        lead="Ledger"
        members={[
          { name: "Fern", job: "Match payments" },
          { name: "Moss", job: "File the report" },
        ]}
      />
    </div>
  )
}
