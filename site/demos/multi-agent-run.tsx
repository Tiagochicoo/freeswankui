import { useSteps } from "@/components/swank/elapsed-time"
import { MultiAgentRun } from "@/components/swank/multi-agent-run"

const script = [
  ["Wick", "Leads the research", ""],
  ["Finch", "Reads the city report", "Wick"],
  ["Sage", "Compares rents", "Wick"],
  ["Nib", "Leads the writing", ""],
  ["Echo", "Drafts the intro", "Nib"],
  ["Tally", "Leads the numbers", ""],
  ["Penny", "Adds up the wages", "Tally"],
  ["Baton", "Asks the bank", "Tally"],
  ["Fern", "Checks the spelling", "Nib"],
  ["Moss", "Draws the chart", "Tally"],
  ["Wren", "Reads three reviews", "Wick"],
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
