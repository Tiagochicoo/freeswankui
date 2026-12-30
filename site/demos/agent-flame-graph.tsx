import { AgentFlameGraph } from "@/components/swank/agent-flame-graph"

export default function Demo() {
  return (
    <AgentFlameGraph
      className="max-w-3xl"
      spans={[
        { id: "1", name: "Plan the opening", kind: "agent", start: 0, end: 40 },
        { id: "2", name: "Think", kind: "model", start: 0, end: 5, parent: "1" },
        { id: "3", name: "Scout", kind: "agent", start: 5, end: 24, parent: "1" },
        { id: "4", name: "Quill", kind: "agent", start: 24, end: 37, parent: "1" },
        { id: "5", name: "Search", kind: "tool", start: 5, end: 12, parent: "3" },
        { id: "6", name: "Read pages", kind: "tool", start: 12, end: 19, parent: "3" },
        { id: "7", name: "Sum up", kind: "model", start: 19, end: 24, parent: "3" },
        { id: "8", name: "Write", kind: "model", start: 24, end: 33, parent: "4" },
        { id: "9", name: "Save", kind: "tool", start: 33, end: 37, parent: "4", failed: true },
        { id: "10", name: "Open page", kind: "tool", start: 12, end: 15, parent: "6" },
        { id: "11", name: "Clean text", kind: "model", start: 15, end: 19, parent: "6" },
      ]}
    />
  )
}
