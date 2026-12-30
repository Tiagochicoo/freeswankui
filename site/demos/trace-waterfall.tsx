import { TraceWaterfall } from "@/components/swank/trace-waterfall"

export default function Demo() {
  return (
    <TraceWaterfall
      className="max-w-3xl"
      spans={[
        { id: "1", name: "Answer a customer", kind: "agent", start: 0, end: 14.2 },
        { id: "2", name: "Read the question", kind: "model", start: 0.1, end: 1.4, cost: 0.004, parent: "1" },
        { id: "3", name: "Finch", kind: "agent", start: 1.5, end: 9.6, parent: "1" },
        { id: "4", name: "Find the order", kind: "tool", start: 1.6, end: 2.5, parent: "3" },
        { id: "5", name: "Ask the carrier", kind: "tool", start: 2.6, end: 7.9, parent: "3" },
        { id: "6", name: "Sum it up", kind: "model", start: 8, end: 9.5, cost: 0.006, parent: "3" },
        { id: "7", name: "Save a note", kind: "tool", start: 9.7, end: 10.3, parent: "1", failed: true },
        { id: "8", name: "Write the reply", kind: "model", start: 10.4, end: 14.1, cost: 0.013, parent: "1" },
      ]}
    />
  )
}
