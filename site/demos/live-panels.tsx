import { ArrowLeftRight, ArrowRight, Brain, Coins, TriangleAlert } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { LivePanels } from "@/components/swank/live-panels"
import { Sparkline } from "@/components/swank/sparkline"
import { TickProgress } from "@/components/swank/tick-progress"

export default function Demo() {
  return (
    <LivePanels
      className="max-w-sm"
      views={[
        {
          id: "1",
          title: "Errors",
          value: "3 today",
          icon: <TriangleAlert />,
          tone: "red",
          view: (
            <ul className="space-y-2">
              {["The carrier timed out twice", "The bank key expired"].map((text) => (
                <li key={text} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-red-500" />
                  {text}
                </li>
              ))}
            </ul>
          ),
        },
        {
          id: "2",
          title: "Spend",
          value: "$4.18",
          icon: <Coins />,
          tone: "amber",
          view: <Sparkline values={[2, 3, 3, 5, 4, 6, 8]} className="h-12 w-full text-amber-500" />,
        },
        {
          id: "3",
          title: "Handoffs",
          value: "14",
          icon: <ArrowLeftRight />,
          tone: "blue",
          view: (
            <p className="flex items-center gap-2">
              <AgentMark name="Scout" />
              Scout
              <ArrowRight className="size-3.5 text-muted-foreground" />
              <AgentMark name="Quill" />
              Quill
            </p>
          ),
        },
        { id: "4", title: "Memory", value: "64% full", icon: <Brain />, tone: "violet", view: <TickProgress label="Memory" value={64} /> },
      ]}
    />
  )
}
