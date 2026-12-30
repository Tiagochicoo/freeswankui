import { Mail, Send, Sparkles, UserRound } from "lucide-react"

import { NodeCard } from "@/components/swank/node-card"

export default function Demo() {
  return (
    <div className="grid w-full max-w-lg items-start gap-3 sm:grid-cols-2">
      <NodeCard
        selected
        status="running"
        tone="violet"
        icon={<Sparkles />}
        title="Sort the ticket"
        subtitle="AI step"
        rows={[
          { label: "Reads", value: "Subject, body" },
          { label: "Answers with", value: "One of 6 topics" },
          { label: "If unsure", value: "Asks a person" },
        ]}
        footer={{ label: "Running for", value: "2.4 s" }}
      />
      <div className="space-y-3">
        <NodeCard status="done" tone="blue" icon={<Mail />} title="New email" subtitle="hello@fernpost.example" />
        <NodeCard status="error" tone="green" icon={<Send />} title="Send a reply" subtitle="Address not found" />
        <NodeCard skipped tone="amber" icon={<UserRound />} title="Ask a person" subtitle="Only when unsure" />
      </div>
    </div>
  )
}
