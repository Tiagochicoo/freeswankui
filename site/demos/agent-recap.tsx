import { AgentRecap } from "@/components/swank/agent-recap"

export default function Demo() {
  return (
    <AgentRecap
      className="max-w-3xl"
      title="Last night"
      activity={[4, 9, 22, 14, 6, 3, 11, 31, 18, 7].map((count, i) => ({ hour: `${(i + 21) % 24}:00`, count }))}
      items={[
        { id: "1", agent: "Relay", title: "Refund $86.40 to Tom Reed?", column: "Needs you", action: "Approve" },
        { id: "2", agent: "Quill", title: "Pick a photo for the newsletter", column: "Needs you", action: "Choose" },
        { id: "3", agent: "Ledger", title: "The bank import stopped at row 40", column: "Failed", action: "Retry" },
        { id: "4", agent: "Scout", title: "Found three cheaper flour mills", column: "Done" },
        { id: "5", agent: "Tally", title: "Matched 88 payments", column: "Done" },
      ]}
    />
  )
}
