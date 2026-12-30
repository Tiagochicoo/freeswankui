import { Hand, Inbox, Mail, MessageSquare, Phone } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { FlowCanvas } from "@/components/swank/flow-canvas"
import { RollingNumber } from "@/components/swank/reaction-bar"
import { cn } from "@/lib/utils"

export type IncomingItem = { id: string; from: string; text: string; kind: "mail" | "chat" | "call" }

export function InboxDispatcher({
  dispatcher,
  item,
  team,
  teams,
  waiting,
  className,
}: {
  dispatcher: string
  /** The one being sorted now. */ item?: IncomingItem
  /** Where it goes. Undefined while reading. */ team?: string
  teams: { id: string; label: string; count: number; you?: boolean }[]
  waiting: number
  className?: string
}) {
  const height = teams.length * 58
  const icon = { mail: <Mail />, chat: <MessageSquare />, call: <Phone /> }
  return (
    <FlowCanvas
      label="Message triage"
      className={cn("w-full text-[13px]", className)}
      width={760}
      height={height}
      nodes={[
        {
          id: "in",
          x: 0,
          y: height / 2 - 36,
          width: 230,
          height: 72,
          body: item && (
            <div
              key={item.id}
              className="flex h-18 items-center gap-3 rounded-xl bg-card px-3 shadow-xs ring-1 ring-border/70 transition-[opacity,translate] duration-300 starting:-translate-x-4 starting:opacity-0 [&_svg]:size-4"
            >
              <span className="text-muted-foreground">{icon[item.kind]}</span>
              <div className="min-w-0">
                <p className="truncate font-medium">{item.from}</p>
                <p className="line-clamp-2 text-xs text-muted-foreground">{item.text}</p>
              </div>
            </div>
          ),
        },
        {
          id: "sort",
          x: 310,
          y: height / 2 - 34,
          width: 110,
          height: 68,
          body: (
            <div className="flex h-17 flex-col items-center justify-center gap-1 rounded-2xl bg-card shadow-xs ring-1 ring-border">
              <AgentMark name={dispatcher} working={!team} className="size-5" />
              <span className="text-xs">{waiting} waiting</span>
            </div>
          ),
        },
        ...teams.map((place, i) => ({
          id: place.id,
          x: 550,
          y: i * 58 + 7,
          width: 210,
          height: 44,
          body: (
            <div
              className={cn(
                "flex h-11 items-center gap-2.5 rounded-xl bg-card px-3 shadow-xs ring-1 ring-border/70 transition-shadow",
                team === place.id && (place.you ? "ring-2 ring-amber-500" : "ring-2 ring-blue-500")
              )}
            >
              {place.you ? (
                <Hand aria-hidden className="size-4 text-amber-700 dark:text-amber-400" />
              ) : (
                <Inbox aria-hidden className="size-4 text-muted-foreground" />
              )}
              <span className="flex-1">{place.label}</span>
              <RollingNumber value={place.count} className="font-medium" />
            </div>
          ),
        })),
      ]}
      compact={{
        width: 330,
        height: 180 + teams.length * 54,
        axis: "rail",
        at: Object.fromEntries([
          ["in", { x: 0, y: 0, width: 330 }],
          ["sort", { x: 0, y: 96 }],
          ...teams.map((place, i) => [place.id, { x: 48, y: 184 + i * 54, width: 282 }]),
        ]),
      }}
      edges={[
        { from: "in", to: "sort", tone: "gray", live: !team },
        ...teams.map((place) => ({
          from: "sort",
          to: place.id,
          tone: team === place.id ? (place.you ? ("amber" as const) : ("blue" as const)) : ("gray" as const),
          live: team === place.id,
          dashed: place.you,
        })),
      ]}
      renderNode={(node) => node.body}
    />
  )
}
