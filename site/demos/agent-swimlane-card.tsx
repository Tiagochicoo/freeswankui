import { AgentSwimlaneCard } from "@/components/swank/agent-swimlane-card"

export default function Demo() {
  return (
    <AgentSwimlaneCard
      className="max-w-md"
      title="Order 200 aprons"
      end={90}
      now={70}
      handoffs={[
        ["a", "b"],
        ["b", "c"],
        ["c", "d"],
      ]}
      lanes={[
        {
          agent: "Wick",
          bars: [
            { id: "a", start: 0, end: 14, label: "Plan" },
            { id: "d", start: 60, end: 70, label: "Order", live: true },
          ],
        },
        { agent: "Finch", bars: [{ id: "b", start: 17, end: 38, label: "Compare", tone: "violet" }] },
        { agent: "Penny", bars: [{ id: "c", start: 41, end: 57, label: "Budget", tone: "green" }] },
      ]}
    />
  )
}
