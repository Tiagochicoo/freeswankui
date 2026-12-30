"use client"

import { Database } from "lucide-react"

import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { toast } from "@/components/swank/toaster"
import { useNav } from "@/components/saas/nav"
import { sample, type Mood } from "@/lib/saas/api"
import { refresh } from "@/lib/saas/use-data"

/** Shows the empty, slow and failing states. Delete this file, and its one use in app-frame.tsx, once your own data is connected. */
export function SampleMenu() {
  const nav = useNav()
  const mood = sample.mood()
  const setMood = (next: Mood) => {
    sample.setMood(next)
    refresh(true)
  }
  const replace = (change: () => void, text: string) => {
    change()
    refresh(true)
    nav.go("/dashboard")
    toast(text)
  }
  return (
    <DropdownMenu
      label="Sample data"
      placement="bottom-end"
      trigger={
        <>
          <Database />
          <span className="max-md:hidden">Sample data</span>
        </>
      }
      triggerProps={{ variant: "ghost", size: "sm", "aria-label": "Sample data", className: "border border-dashed border-foreground/20" }}
      items={[
        { label: "Fill with sample data", onSelect: () => replace(sample.fill, "The sample studio is back") },
        { label: "Empty the workspace", onSelect: () => replace(sample.clear, "The workspace is empty") },
        "separator",
        { label: "Server answers", checked: mood === "normal", onSelect: () => setMood("normal") },
        { label: "Server is slow", checked: mood === "slow", onSelect: () => setMood("slow") },
        { label: "Server fails", checked: mood === "failing", onSelect: () => setMood("failing") },
      ]}
    />
  )
}
