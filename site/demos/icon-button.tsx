import * as React from "react"
import { Bookmark, Ellipsis, Link2, Plus } from "lucide-react"

import { IconButton } from "@/components/swank/icon-button"

export default function Demo() {
  const [saved, setSaved] = React.useState(true)
  return (
    <div className="flex items-center gap-2">
      <IconButton label="Save for later" pressed={saved} onClick={() => setSaved(!saved)}>
        <Bookmark className={saved ? "fill-current" : ""} />
      </IconButton>
      <IconButton label="Copy link" variant="outline">
        <Link2 />
      </IconButton>
      <IconButton label="New chat" variant="primary" keys="mod+j">
        <Plus />
      </IconButton>
      <IconButton label="More" small>
        <Ellipsis />
      </IconButton>
    </div>
  )
}
