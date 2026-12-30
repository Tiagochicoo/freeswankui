import { CalendarPlus, Folder, Mail, Settings, Sparkles, SunMoon } from "lucide-react"

import { type Command, CommandList } from "@/components/swank/command-menu"
import { lifted } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

const commands: Command[] = [
  { group: "Suggestions", label: "Write an email", detail: "Mail", icon: <Mail />, keys: "mod+1" },
  { group: "Suggestions", label: "Ask the assistant", detail: "Summaries and drafts", icon: <Sparkles />, keys: "mod+2" },
  { group: "Suggestions", label: "Schedule a meeting", detail: "Calendar", icon: <CalendarPlus />, keys: "mod+3" },
  { group: "Go to", label: "Projects", icon: <Folder /> },
  { group: "Go to", label: "Settings", icon: <Settings />, keys: "mod+," },
  { group: "Appearance", label: "Switch theme", icon: <SunMoon />, onSelect: () => document.documentElement.classList.toggle("dark") },
]
export default function Demo() {
  return <CommandList commands={commands} className={cn("max-w-md", lifted)} />
}
