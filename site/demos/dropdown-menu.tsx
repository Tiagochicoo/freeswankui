import * as React from "react"
import { ChevronDown, Copy, FolderInput, Pencil, Rows3, Trash2 } from "lucide-react"

import { DropdownMenu } from "@/components/swank/dropdown-menu"

export default function Demo() {
  const [compact, setCompact] = React.useState(true)
  return (
    <DropdownMenu
      label="Project actions"
      trigger={
        <>
          Actions
          <ChevronDown className="text-muted-foreground" />
        </>
      }
      items={[
        { label: "Rename", icon: <Pencil />, keys: "r" },
        { label: "Duplicate", icon: <Copy />, keys: "mod+d" },
        { label: "Move to", icon: <FolderInput />, items: [{ label: "Archive" }, { label: "Client work" }, { label: "Internal" }] },
        { label: "Compact view", icon: <Rows3 />, checked: compact, onSelect: () => setCompact(!compact) },
        "separator",
        { label: "Delete", icon: <Trash2 />, danger: true },
      ]}
    />
  )
}
