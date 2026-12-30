import * as React from "react"
import { ChartLine, House, Mail, Send, Users } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { IconRail } from "@/components/swank/icon-rail"

export default function Demo() {
  const [active, setActive] = React.useState("Inbox")
  return (
    <div className="flex h-80 w-full max-w-xs overflow-hidden rounded-xl ring-1 ring-border">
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
      <p className="m-auto text-sm font-medium">{active}</p>
    </div>
  )
}
