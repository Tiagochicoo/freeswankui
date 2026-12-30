import { AgentCluster } from "@/components/swank/agent-cluster"

export default function Demo() {
  return (
    <div className="flex min-h-56 w-full flex-col items-center gap-3">
      <AgentCluster
        defaultOpen
        lead="Wick"
        members={[
          { name: "Finch", job: "Find late parcels", working: true },
          { name: "Nib", job: "Write to customers", working: true },
          { name: "Tally", job: "Add up the refunds" },
        ]}
        message={{ from: "Finch", text: "Four parcels are stuck in Porto." }}
      />
      <AgentCluster
        lead="Penny"
        members={[
          { name: "Fern", job: "Match payments" },
          { name: "Moss", job: "File the report" },
        ]}
      />
    </div>
  )
}
