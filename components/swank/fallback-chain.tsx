import { Check, Clock, MessageSquare, Reply, X } from "lucide-react"

import { FlowBox, FlowCanvas } from "@/components/swank/flow-canvas"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type FallbackTry = { name: string; state: "failed" | "answered" | "trying" | "waiting"; note: string }

export function FallbackChain({ tries, className }: { tries: FallbackTry[]; className?: string }) {
  const height = tries.length * 72
  const won = tries.find((item) => item.state === "answered")
  const now = tries.find((item) => item.state === "trying")
  const tone = { failed: "red", answered: "green", trying: "blue", waiting: "gray" } as const
  return (
    <FlowCanvas
      label="Models tried in order"
      className={cn("w-full text-[13px]", className)}
      width={700}
      height={height}
      nodes={[
        { id: "in", x: 0, y: height / 2 - 28, width: 140, title: "Request", detail: "In", icon: <MessageSquare />, tone: "gray" as const },
        ...tries.map((item, i) => ({
          id: item.name,
          x: 250,
          y: i * 72 + 8,
          width: 200,
          title: item.name,
          detail: item.note,
          icon: item.state === "failed" ? <X /> : item.state === "answered" ? <Check /> : item.state === "trying" ? <Spinner /> : <Clock />,
          tone: tone[item.state],
        })),
        {
          id: "out",
          x: 560,
          y: height / 2 - 28,
          width: 140,
          title: "Answer",
          detail: won ? won.note : "Waiting",
          icon: <Reply />,
          tone: won ? ("green" as const) : ("gray" as const),
        },
      ]}
      compact={{
        width: 330,
        height: 84 + tries.length * 66 + 74,
        axis: (edge) => (edge.to === "out" ? "rail-end" : "rail"),
        at: Object.fromEntries([
          ["in", { x: 0, y: 0 }],
          ...tries.map((item, i) => [item.name, { x: 48, y: 78 + i * 66, width: 234 }]),
          ["out", { x: 190, y: 84 + tries.length * 66 + 12 }],
        ]),
      }}
      edges={[
        ...tries.map((item) => ({
          from: "in",
          to: item.name,
          tone: tone[item.state],
          dashed: item.state === "waiting" || item.state === "failed",
          live: item.state === "trying",
        })),
        ...(won ? [{ from: won.name, to: "out", tone: "green" as const, live: true }] : now ? [{ from: now.name, to: "out", tone: "gray" as const, dashed: true }] : []),
      ]}
      renderNode={(node) => (
        <FlowBox
          icon={node.icon}
          title={node.title}
          detail={node.detail}
          tone={node.tone}
          className={cn(node.tone === "gray" && node.id !== "in" && "opacity-70")}
        />
      )}
    />
  )
}
