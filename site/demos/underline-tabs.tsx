import * as React from "react"
import { CalendarDays, Columns3, Rows3 } from "lucide-react"

import { UnderlineTabs } from "@/components/swank/underline-tabs"

export default function Demo() {
  const [tab, setTab] = React.useState<"list" | "board" | "calendar">("board")
  return (
    <UnderlineTabs
      className="w-full max-w-md"
      label="View"
      value={tab}
      onValueChange={setTab}
      tabs={[
        { value: "list", label: "List", icon: <Rows3 /> },
        { value: "board", label: "Board", icon: <Columns3 />, count: 12 },
        { value: "calendar", label: "Calendar", icon: <CalendarDays /> },
      ]}
    />
  )
}
