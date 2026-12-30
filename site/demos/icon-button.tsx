import * as React from "react"
import { Archive, Bell, BellOff, Bookmark, Ellipsis, Link2, Plus, Reply, Trash2 } from "lucide-react"

import { IconButton } from "@/components/swank/icon-button"

export default function Demo() {
  const [saved, setSaved] = React.useState(true)
  const [muted, setMuted] = React.useState(false)
  return (
    <div className="flex flex-col items-center gap-6">
      <div role="toolbar" aria-label="Message" className="flex items-center gap-0.5 rounded-xl bg-card p-1 shadow-xs ring-1 ring-border">
        <IconButton label="Reply" keys="r">
          <Reply />
        </IconButton>
        <IconButton label="Archive" keys="e">
          <Archive />
        </IconButton>
        <IconButton label={muted ? "Unmute" : "Mute"} pressed={muted} onClick={() => setMuted(!muted)}>
          {muted ? <BellOff /> : <Bell />}
        </IconButton>
        <span aria-hidden className="mx-1 h-4 w-px bg-border" />
        <IconButton label="Delete" className="hover:text-red-700 dark:hover:text-red-400">
          <Trash2 />
        </IconButton>
      </div>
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
    </div>
  )
}
