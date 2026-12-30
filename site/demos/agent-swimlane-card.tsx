import { AgentSwimlaneCard } from "@/components/swank/agent-swimlane-card"

export default function Demo() {
  return (
    <AgentSwimlaneCard
      className="max-w-md"
      title="Order 200 aprons"
      end={80}
      now={70}
      handoffs={[
        ["a", "b"],
        ["b", "c"],
        ["c", "d"],
      ]}
      lanes={[
        {
          agent: "Beacon",
          bars: [
            { id: "a", start: 0, end: 14, label: "Plan" },
            { id: "d", start: 60, end: 70, live: true },
          ],
        },
        { agent: "Scout", bars: [{ id: "b", start: 17, end: 38, label: "Compare", tone: "violet" }] },
        { agent: "Ledger", bars: [{ id: "c", start: 41, end: 57, label: "Budget", tone: "green" }] },
      ]}
    />
  )
}
