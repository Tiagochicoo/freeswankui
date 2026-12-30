"use client"

import * as React from "react"
import { X } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { floating } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type Collaborator = {
  id: string
  name: string
  /** The color of their cursor. */ color: string
  /** What they are doing. */ detail?: string
  away?: boolean
}
export type CollaboratorBarProps = {
  people: Collaborator[]
  /** The person whose view you follow. */
  following?: string
  /** Called with undefined to stop. */
  onFollow?: (id: string | undefined) => void
  max?: number
  /** Anything after the people, such as a share button. */
  children?: React.ReactNode
  className?: string
}

function Face({ person, className }: { person: Collaborator; className?: string }) {
  return (
    <span
      className={cn("flex rounded-full bg-background p-[3px]", person.away && "opacity-50", className)}
      style={{ boxShadow: `inset 0 0 0 2px ${person.color}` }}
    >
      <SwankAvatar name={person.name} className="size-6" />
    </span>
  )
}

export function CollaboratorBar({ people, following, onFollow, max = 4, children, className }: CollaboratorBarProps) {
  const id = React.useId()
  const leader = people.find((person) => person.id === following)
  return (
    <div
      className={cn(
        "flex w-fit items-center gap-1 rounded-2xl bg-popover p-1 text-[13px] text-popover-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_1px_2px_rgb(0_0_0/0.08),0_12px_32px_-10px_rgb(0_0_0/0.3)] ring-1 ring-border",
        className
      )}
    >
      <button
        type="button"
        popoverTarget={id}
        aria-haspopup="dialog"
        aria-label={`${people.length} people here. Show everyone`}
        className="flex h-8 items-center rounded-xl px-1 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span aria-hidden className="flex -space-x-1.5">
          {people.slice(0, max).map((person) => (
            <Face key={person.id} person={person} />
          ))}
        </span>
        {people.length > max && <span className="px-1.5 text-xs text-muted-foreground tabular-nums">+{people.length - max}</span>}
      </button>
      {leader && (
        <button
          type="button"
          onClick={() => onFollow?.(undefined)}
          className="flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_1px_2px_rgb(0_0_0/0.2)] transition-[scale,opacity] duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] outline-none active:scale-96 motion-reduce:transition-none starting:scale-90 starting:opacity-0 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          style={{ background: leader.color }}
        >
          Following {leader.name.split(" ")[0]}
          <X aria-hidden className="size-3" />
          <span className="sr-only">, press to stop</span>
        </button>
      )}
      {children}
      <div id={id} popover="auto" role="dialog" aria-label="People here" className={cn(floating("bottom-end"), "w-64 p-1.5")}>
        <ul>
          {people.map((person) => (
            <li key={person.id} className="flex items-center gap-2.5 rounded-lg p-1.5 hover:bg-muted/60">
              <Face person={person} />
              <span className="min-w-0 flex-1">
                <span className="block truncate leading-4.5 font-medium">{person.name}</span>
                <span className="block truncate text-xs text-muted-foreground">{person.away ? "Away" : (person.detail ?? "Here now")}</span>
              </span>
              {onFollow && !person.away && (
                <SwankButton
                  size="sm"
                  variant="ghost"
                  aria-pressed={person.id === following}
                  aria-label={person.id === following ? `Stop following ${person.name}` : `Follow ${person.name}`}
                  onClick={() => onFollow(person.id === following ? undefined : person.id)}
                >
                  {person.id === following ? "Stop" : "Follow"}
                </SwankButton>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
