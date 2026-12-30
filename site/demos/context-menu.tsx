import { ExternalLink, FileText, Link2, Trash2, Users } from "lucide-react"

import { ContextMenu } from "@/components/swank/context-menu"

export default function Demo() {
  return (
    <ContextMenu
      label="File actions"
      className="w-full max-w-sm"
      items={[
        { label: "Open", icon: <ExternalLink />, keys: "enter" },
        { label: "Copy link", icon: <Link2 />, keys: "mod+l" },
        { label: "Share with", icon: <Users />, items: [{ label: "Design" }, { label: "Engineering" }] },
        "separator",
        { label: "Delete", icon: <Trash2 />, danger: true },
      ]}
    >
      <div
        tabIndex={0}
        className="rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70 outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="flex items-center gap-3">
          <FileText className="size-4 text-muted-foreground" />
          <span className="font-medium">launch-plan.pdf</span>
          <span className="ml-auto text-muted-foreground">2 min ago</span>
        </div>
        <p className="mt-3 border-t border-border/70 pt-3 text-muted-foreground">Right-click this file, or press and hold it, for its actions.</p>
      </div>
    </ContextMenu>
  )
}
