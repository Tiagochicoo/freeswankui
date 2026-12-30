import { Check, Clock, MessageSquare, Reply, X } from "lucide-react"

import { FlowBox, FlowCanvas } from "@/components/swank/flow-canvas"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type FallbackTry = { name: string; state: "failed" | "answered" | "trying" | "waiting"; note: string }

export function FallbackChain({ tries, className }: { tries: FallbackTry[]; className?: string }) {
  const height = tries.length * 72
  const won = tries.find((item) => item.state === "answered")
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
      edges={[
        ...tries.map((item) => ({
          from: "in",
          to: item.name,
          tone: tone[item.state],
          dashed: item.state === "waiting" || item.state === "failed",
          live: item.state === "trying",
        })),
        ...(won ? [{ from: won.name, to: "out", tone: "green" as const, live: true }] : []),
      ]}
      renderNode={(node) => (
        <FlowBox
          icon={node.icon}
          title={node.title}
          detail={node.detail}
          tone={node.tone}
          className={cn(node.tone === "gray" && node.id !== "in" && "opacity-60")}
        />
      )}
    />
  )
}
