import { AgentHandoff } from "@/components/swank/agent-handoff"

export default function Demo() {
  return (
    <AgentHandoff
      className="max-w-sm"
      stops={[
        { agent: "Relay", did: "Talked to Tom about a late order", passed: ["Order 4817", "Wants a refund"], lost: ["Prefers a call"] },
        { agent: "Scout", did: "Found the parcel in Porto", passed: ["Arrives Friday", "Order 4817"], lost: ["Box is damaged"] },
        { agent: "Quill", did: "Wrote the reply to Tom" },
      ]}
    />
  )
}
