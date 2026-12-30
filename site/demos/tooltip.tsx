import { Bold, Italic, Link2 } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Tooltip } from "@/components/swank/tooltip"

export default function Demo() {
  return (
    <div className="flex gap-1">
      <Tooltip label="Bold" keys="mod+b">
        <SwankButton size="icon" variant="ghost" aria-label="Bold">
          <Bold />
        </SwankButton>
      </Tooltip>
      <Tooltip label="Italic" keys="mod+i">
        <SwankButton size="icon" variant="ghost" aria-label="Italic">
          <Italic />
        </SwankButton>
      </Tooltip>
      <Tooltip label="Add link" keys="mod+l">
        <SwankButton size="icon" variant="ghost" aria-label="Add link">
          <Link2 />
        </SwankButton>
      </Tooltip>
    </div>
  )
}
