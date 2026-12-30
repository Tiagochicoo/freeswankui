import { useSteps } from "@/components/swank/elapsed-time"
import { MultiAgentRun } from "@/components/swank/multi-agent-run"

const script = [
  ["Wick", "Leads the research", "", 52],
  ["Finch", "Reads the city report", "Wick", 18],
  ["Sage", "Compares rents", "Wick", 24],
  ["Nib", "Leads the writing", "", 31],
  ["Echo", "Drafts the intro", "Nib", 9],
  ["Tally", "Leads the numbers", "", 27],
  ["Penny", "Adds up the wages", "Tally", 12],
  ["Fern", "Checks the spelling", "Nib", 6],
  ["Baton", "Asks the bank", "Tally", 14],
  ["Wren", "Reads three reviews", "Wick", 7],
  ["Moss", "Draws the chart", "Tally", 5],
] as const

export default function Demo() {
  const [step] = useSteps(script.length + 1, 2200, true, 5)
  const lines = script.slice(0, step + 3)
  return (
    <MultiAgentRun
      className="max-w-md"
      goal="Plan the second shop"
      lines={lines.map(([agent, text, lead, seconds], i) => {
        // A lead is done once all of its helpers are.
        const last = lead ? i : Math.max(i, ...script.map((line, n) => (line[2] === agent ? n : 0)))
        const done = last < step
        return { id: String(i), agent, text, lead: lead || undefined, state: done ? "done" : "running", seconds: done ? seconds : 1 }
      })}
    />
  )
}
