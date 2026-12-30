import { ReasoningSummary } from "@/components/swank/reasoning-summary"

export default function Demo() {
  return (
    <ReasoningSummary
      className="w-full max-w-xs"
      sources={14}
      models={["Large", "Small"]}
      parts={[
        { label: "Plan", kind: "Thinking", seconds: 6 },
        { label: "Web search", kind: "Searching", seconds: 11 },
        { label: "Compare", kind: "Thinking", seconds: 9 },
        { label: "Open pages", kind: "Reading", seconds: 14 },
        { label: "Search again", kind: "Searching", seconds: 5 },
        { label: "Draft", kind: "Writing", seconds: 12 },
      ]}
    />
  )
}
