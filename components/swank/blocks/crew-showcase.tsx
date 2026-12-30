import * as React from "react"
import { Check } from "lucide-react"

import { ActionLink } from "@/components/swank/action-link"
import { AgentMark } from "@/components/swank/agent-mark"
import { useSteps } from "@/components/swank/elapsed-time"
import { cn } from "@/lib/utils"

export type CrewMember = {
  name: string
  job: string
  text: string
  tint: string
  /** Lines that appear one by one. */ work: string[]
  result: string
}

export function CrewShowcase({
  heading,
  members,
  action,
  className,
}: {
  heading: React.ReactNode
  members: CrewMember[]
  action?: { label: string; href: string }
  className?: string
}) {
  const longest = Math.max(...members.map((member) => member.work.length))
  const [tick] = useSteps(100000, 1100)
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-16", className)}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        {heading}
        {action && (
          <ActionLink href={action.href} arrow>
            {action.label}
          </ActionLink>
        )}
      </div>
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {members.map((member, i) => {
          const at = (tick + i * 2) % (longest + 4)
          const done = at >= member.work.length
          return (
            <li key={member.name} className="flex flex-col overflow-hidden rounded-4xl text-neutral-950" style={{ background: member.tint }}>
              <div className="p-6 pb-5">
                <AgentMark name={member.name} working={!done} tile className="size-11" />
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em]">{member.name}</h3>
                <p className="text-[15px] font-medium text-neutral-950/60">{member.job}</p>
                <p className="mt-3 text-[15px] leading-6 text-pretty text-neutral-950/75">{member.text}</p>
              </div>
              <div aria-hidden className="mx-3 mt-auto mb-3 h-46 rounded-3xl bg-white/75 p-4 text-[13px]">
                <ul className="space-y-2.5">
                  {member.work.map((line, n) => (
                    <li
                      key={line}
                      className={cn(
                        "flex items-center gap-2.5 transition-[opacity,translate] duration-400 motion-reduce:transition-none",
                        n > at && "translate-y-1.5 opacity-0"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-4.5 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                          n < at ? "bg-neutral-950 text-white" : "bg-neutral-950/12"
                        )}
                      >
                        {n < at ? (
                          <Check className="size-3" strokeWidth={3} />
                        ) : (
                          <span className="size-1.5 animate-pulse rounded-full bg-neutral-950 motion-reduce:animate-none" />
                        )}
                      </span>
                      <span className="truncate">{line}</span>
                    </li>
                  ))}
                </ul>
                <p
                  className={cn(
                    "mt-3.5 rounded-xl bg-neutral-950 px-3 py-2.5 font-medium text-white transition-[opacity,scale] duration-400 motion-reduce:transition-none",
                    !done && "scale-96 opacity-0"
                  )}
                >
                  {member.result}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
