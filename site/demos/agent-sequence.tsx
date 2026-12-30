import { AgentSequence } from "@/components/swank/agent-sequence"

export default function Demo() {
  return (
    <AgentSequence
      className="max-w-3xl"
      actors={[{ name: "Mina", kind: "person" }, { name: "Wick" }, { name: "Finch" }, { name: "Orders", kind: "tool" }]}
      messages={[
        { from: "Mina", to: "Wick", text: "Where is order 4817?" },
        { from: "Wick", to: "Finch", text: "Find it" },
        { from: "Finch", to: "Orders", text: "Look up", frame: { label: "Tries again", count: 4 } },
        { from: "Orders", to: "Finch", text: "Timed out", reply: true, failed: true },
        { from: "Finch", to: "Orders", text: "Look up" },
        { from: "Orders", to: "Finch", text: "In Porto", reply: true },
        { from: "Finch", to: "Wick", text: "Here by Friday", reply: true },
        { from: "Wick", to: "Mina", text: "It arrives Friday", reply: true },
      ]}
    />
  )
}
