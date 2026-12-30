import * as React from "react"
import { ChartLine, House, Mail, Send, Users } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { IconRail } from "@/components/swank/icon-rail"

const lists: Record<string, [string, string, string][]> = {
  Home: [["Good morning, Ana", "Two things need you today", "8:02"], ["Standup notes", "Shared by Tom Reed", "9:15"]],
  Inbox: [
    ["Tom Reed", "The new labels are here", "9:41"],
    ["Carla Pinto", "Can we move Thursday?", "9:12"],
    ["Ryo Tanabe", "Photos from the workshop", "8:30"],
    ["Julia Stone", "Invoice for December", "Tue"],
  ],
  People: [["Idris Kaplan", "Frontend", "Away"], ["Leela Varma", "Mobile", "Here"], ["Mina Okoye", "Design", "Here"]],
  Reports: [["Weekly summary", "Ready to read", "Mon"], ["Reply times", "41 minutes on average", "Mon"]],
}

export default function Demo() {
  const [active, setActive] = React.useState("Inbox")
  return (
    <div className="flex h-80 w-full max-w-sm overflow-hidden rounded-xl bg-card text-[13px] shadow-xs ring-1 ring-border">
      <IconRail
        mark={<Send />}
        active={active}
        onSelect={setActive}
        items={[
          { label: "Home", icon: <House /> },
          { label: "Inbox", icon: <Mail />, news: true },
          { label: "People", icon: <Users /> },
          { label: "Reports", icon: <ChartLine /> },
        ]}
      >
        <SwankAvatar name="Ana Beck" />
      </IconRail>
      <div className="min-w-0 flex-1">
        <h3 className="flex h-13 items-center border-b border-border/70 px-4 font-semibold">{active}</h3>
        <ul>
          {lists[active].map(([title, text, side]) => (
            <li key={title} className="mx-4 flex gap-3 border-b border-border/60 py-2.5 leading-[1.125rem] last:border-0">
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{title}</span>
                <span className="block truncate text-xs text-muted-foreground">{text}</span>
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">{side}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
