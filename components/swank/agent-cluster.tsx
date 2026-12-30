"use client"

import * as React from "react"
import { Check, ChevronDown } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { Collapse } from "@/components/swank/collapse"
import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type GroupMember = { name: string; job: string; working?: boolean }
export type AgentClusterProps = {
  lead: string
  members: GroupMember[]
  message?: { from: string; text: string }
  defaultOpen?: boolean
  className?: string
}

export function AgentCluster({ lead, members, message, defaultOpen = false, className }: AgentClusterProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const busy = members.filter((member) => member.working).length
  return (
    <div
      className={cn(
        "w-full overflow-hidden bg-card text-[13px] shadow-sm ring-1 ring-border/70 transition-[max-width,border-radius] duration-350 ease-out motion-reduce:transition-none",
        open ? "max-w-sm rounded-[20px]" : "max-w-60 rounded-[20px]",
        className
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-10 w-full items-center gap-2 rounded-[20px] px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <AgentMark name={lead} working={busy > 0} />
        <span className="font-medium">{lead}</span>
        <span className="flex -space-x-0.5">
          {!open && members.map((member) => <AgentMark key={member.name} name={member.name} working={member.working} className="size-3.5" />)}
        </span>
        <span className="ml-auto text-xs text-muted-foreground">{busy ? `${busy} working` : "Done"}</span>
        <ChevronDown aria-hidden className={cn("size-3.5 text-muted-foreground transition-[rotate]", open && "rotate-180")} />
      </button>
      <Collapse open={open}>
        <ul className="border-t border-border/70 px-3 py-2">
          {members.map((member) => (
            <li key={member.name} className="flex h-8 items-center gap-2">
              <AgentMark name={member.name} working={member.working} className="size-3.5" />
              <span className="w-14 font-medium">{member.name}</span>
              <span className="min-w-0 flex-1 truncate text-muted-foreground">{member.job}</span>
              {member.working ? <Spinner className="size-3" /> : <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />}
            </li>
          ))}
        </ul>
        {message && (
          <p className="mx-3 mb-3 rounded-xl bg-muted/60 px-3 py-2 leading-5">
            <span className="font-medium">{message.from}:</span> <span className="text-muted-foreground">{message.text}</span>
          </p>
        )}
      </Collapse>
    </div>
  )
}
