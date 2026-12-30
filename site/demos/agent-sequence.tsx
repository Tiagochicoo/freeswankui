import { AgentSequence } from "@/components/swank/agent-sequence"

export default function Demo() {
  return (
    <AgentSequence
      className="max-w-3xl"
      actors={[{ name: "Mina", kind: "person" }, { name: "Beacon" }, { name: "Scout" }, { name: "Orders", kind: "tool" }]}
      messages={[
        { from: "Mina", to: "Beacon", text: "Where is order 4817?" },
        { from: "Beacon", to: "Scout", text: "Find it" },
        { from: "Scout", to: "Orders", text: "Look up", frame: { label: "Tries again", count: 4 } },
        { from: "Orders", to: "Scout", text: "Timed out", reply: true, failed: true },
        { from: "Scout", to: "Orders", text: "Look up" },
        { from: "Orders", to: "Scout", text: "In Porto", reply: true },
        { from: "Scout", to: "Beacon", text: "Here by Friday", reply: true },
        { from: "Beacon", to: "Mina", text: "It arrives Friday", reply: true },
      ]}
    />
  )
}
