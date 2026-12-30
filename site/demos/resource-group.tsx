import * as React from "react"
import { Ship, Waves, Wind } from "lucide-react"

import { ResourceGroup } from "@/components/swank/resource-group"

export default function Demo() {
  const [open, setOpen] = React.useState(true)
  const [more, setMore] = React.useState(true)
  return (
    <div className="flex w-full max-w-md items-start gap-4">
      <ResourceGroup
        inUse
        title="Tools"
        open={open}
        onOpenChange={setOpen}
        items={[
          { id: "a", label: "Tide table", detail: "Today", icon: <Waves />, state: "done" },
          { id: "b", label: "Wind", detail: "Next 6 hours", icon: <Wind />, state: "running" },
          { id: "c", label: "Boat log", icon: <Ship />, state: "unused" },
        ]}
      />
      <ResourceGroup
        title="Reports to"
        open={more}
        onOpenChange={setMore}
        items={[]}
        empty="Pick where the result goes."
        options={[{ label: "Email" }, { label: "Team chat" }]}
      />
    </div>
  )
}
