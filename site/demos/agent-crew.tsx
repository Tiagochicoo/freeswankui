import { AgentCrew } from "@/components/swank/agent-crew"

export default function Demo() {
  return (
    <AgentCrew
      lead={{ id: "0", name: "Beacon", role: "Lead", doing: "Waiting for two answers", context: 42, tools: ["Plan", "Ask"] }}
      crew={[
        { id: "1", name: "Scout", role: "Research", doing: "Reading 12 reviews", context: 64, tools: ["Web", "Files"] },
        { id: "2", name: "Quill", role: "Writing", doing: "Drafting the summary", context: 28, tools: ["Docs"] },
        { id: "3", name: "Tally", role: "Numbers", doing: "Checking the totals", context: 88, tools: ["Sheets", "Code"] },
        { id: "4", name: "Relay", role: "Mail", doing: "Nothing to do", context: 5, tools: ["Mail"], idle: true },
      ]}
      handing={["1", "3"]}
    />
  )
}
