import * as React from "react"
import { Clock, Mail, Send, Sparkles, Split, Table2 } from "lucide-react"

import { NodePicker } from "@/components/swank/node-picker"

const groups = [
  {
    label: "Start",
    items: [
      { id: "mail", title: "New email", detail: "When a message arrives", icon: <Mail />, tone: "blue" },
      { id: "time", title: "On a schedule", detail: "Every hour, day or week", icon: <Clock />, tone: "blue" },
    ],
  },
  {
    label: "Think",
    items: [
      { id: "ai", title: "Ask a model", detail: "Write, sort or summarize", icon: <Sparkles />, tone: "violet", also: "ai llm prompt" },
      { id: "split", title: "Split", detail: "Take one of several paths", icon: <Split />, tone: "amber", also: "if branch condition" },
    ],
  },
  {
    label: "Act",
    items: [
      { id: "send", title: "Send a message", detail: "Email or chat", icon: <Send />, tone: "green" },
      { id: "table", title: "Add a row", detail: "To any table", icon: <Table2 />, tone: "green" },
    ],
  },
] satisfies React.ComponentProps<typeof NodePicker>["groups"]
export default function Demo() {
  const [last, setLast] = React.useState("")
  return (
    <div className="space-y-3">
      <NodePicker groups={groups} onPick={(node) => setLast(node.title)} />
      <p role="status" className="h-4 text-center text-xs text-muted-foreground">
        {last && `Added "${last}"`}
      </p>
    </div>
  )
}
