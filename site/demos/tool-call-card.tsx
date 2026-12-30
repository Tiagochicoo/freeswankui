import * as React from "react"
import { Mail, Search, Truck } from "lucide-react"

import { type ToolCall, ToolCallGroup } from "@/components/swank/tool-call-card"

const first: ToolCall[] = [
  {
    id: "1",
    tool: "find_orders",
    summary: "3 late orders since Monday",
    state: "done",
    seconds: 0.8,
    icon: <Search />,
    input: '{\n  "status": "late",\n  "since": "2026-12-28"\n}',
    output: '{\n  "orders": [4817, 4802, 4799]\n}',
  },
  {
    id: "2",
    tool: "get_carrier",
    summary: "The carrier did not answer",
    state: "failed",
    seconds: 10,
    icon: <Truck />,
    input: '{ "order": 4817 }',
    output: "Timed out after 10 seconds",
  },
  {
    id: "3",
    tool: "write_email",
    summary: "Drafting a note to Tom Reed",
    state: "running",
    seconds: 4,
    icon: <Mail />,
    input: '{ "to": "Tom Reed" }',
  },
]
export default function Demo() {
  const [calls, setCalls] = React.useState(first)
  return (
    <ToolCallGroup
      className="w-full max-w-md"
      calls={calls}
      onRetry={(id) =>
        setCalls(
          calls.map((call) =>
            call.id === id ? { ...call, state: "done", seconds: 1.2, summary: "Arrives on Friday", output: '{ "eta": "Friday" }' } : call
          )
        )
      }
    />
  )
}
