import { Bold, Italic, Link2, List, Quote } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Tooltip } from "@/components/swank/tooltip"

const tools = [
  { label: "Bold", keys: "mod+b", icon: <Bold /> },
  { label: "Italic", keys: "mod+i", icon: <Italic /> },
  { label: "Add link", keys: "mod+l", icon: <Link2 /> },
  { label: "Quote", icon: <Quote /> },
  { label: "Bulleted list", icon: <List /> },
]

export default function Demo() {
  return (
    <div role="toolbar" aria-label="Formatting" className="flex gap-0.5 rounded-xl bg-card p-1 shadow-xs ring-1 ring-border">
      {tools.map(({ label, keys, icon }) => (
        <Tooltip key={label} label={label} keys={keys}>
          <SwankButton size="icon" variant="ghost" aria-label={label}>
            {icon}
          </SwankButton>
        </Tooltip>
      ))}
    </div>
  )
}
