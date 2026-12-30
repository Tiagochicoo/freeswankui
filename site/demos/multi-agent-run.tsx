import { useSteps } from "@/components/swank/elapsed-time"
import { MultiAgentRun } from "@/components/swank/multi-agent-run"

const script = [
  ["Beacon", "Leads the research", ""],
  ["Scout", "Reads the city report", "Beacon"],
  ["Sage", "Compares rents", "Beacon"],
  ["Quill", "Leads the writing", ""],
  ["Echo", "Drafts the intro", "Quill"],
  ["Tally", "Leads the numbers", ""],
  ["Ledger", "Adds up the wages", "Tally"],
  ["Relay", "Asks the bank", "Tally"],
  ["Fern", "Checks the spelling", "Quill"],
  ["Moss", "Draws the chart", "Tally"],
  ["Wren", "Reads three reviews", "Beacon"],
]
export default function Demo() {
  const [step] = useSteps(script.length + 3, 900)
  return (
    <MultiAgentRun
      className="max-w-md"
      goal="Plan the second shop"
      lines={script
        .slice(0, step + 3)
        .map(([agent, text, lead], i) => ({ id: String(i), agent, text, lead: lead || undefined, state: i < step ? "done" : "running" }))}
    />
  )
}
