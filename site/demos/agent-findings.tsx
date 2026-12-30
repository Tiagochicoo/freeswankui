import { AgentFindings, type Finding } from "@/components/swank/agent-findings"
import { useSteps } from "@/components/swank/elapsed-time"

const list: Finding[] = [
  { id: "1", agent: "Finch", level: "Note", text: "Photos have no captions" },
  { id: "2", agent: "Tally", level: "Serious", text: "Checkout adds tax twice" },
  { id: "3", agent: "Nib", level: "Minor", text: "Two typos on the menu" },
  { id: "4", agent: "Finch", level: "Minor", text: "Map link opens the old shop" },
  { id: "5", agent: "Tally", level: "Note", text: "Prices match the list" },
]
export default function Demo() {
  const [tick] = useSteps(100000, 800)
  const at = (tick + 7) % 18
  return (
    <AgentFindings
      className="w-full max-w-sm"
      title="Checking the new website"
      agents={[
        { name: "Finch", checks: "Links and photos", progress: at / 14 },
        { name: "Tally", checks: "Prices and tax", progress: at / 11 },
        { name: "Nib", checks: "Spelling", progress: at / 8 },
      ].map((item) => ({ ...item, progress: Math.min(1, item.progress) }))}
      findings={list.slice(0, Math.floor(at / 3))}
    />
  )
}
