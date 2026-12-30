import { AgentBranches } from "@/components/swank/agent-branches"

export default function Demo() {
  return (
    <AgentBranches
      className="w-full max-w-lg"
      rows={[
        { id: "1", agent: "Wick", text: "Split the job in three", seconds: 4 },
        { id: "2", lane: 1, tone: "violet", parents: ["1"], agent: "Finch", text: "Find late orders", seconds: 18 },
        { id: "3", lane: 2, tone: "green", parents: ["1"], agent: "Tally", text: "Check the invoices", seconds: 26 },
        { id: "4", lane: 1, tone: "violet", parents: ["2"], agent: "Finch", text: "Ask the carrier", seconds: 31, live: true },
        { id: "5", lane: 2, tone: "green", parents: ["3"], agent: "Tally", text: "Found two mistakes", seconds: 9 },
        { id: "6", parents: ["1", "4", "5"], tone: "gray", agent: "Wick", text: "Join both answers", waits: true },
      ]}
    />
  )
}
