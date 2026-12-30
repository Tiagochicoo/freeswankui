"use client"

import * as React from "react"
import { ChevronDown, Cookie } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { lifted } from "@/components/swank/popover"
import { Switch } from "@/components/swank/switch"
import { cn } from "@/lib/utils"

export type CookieKind = {
  value: string
  label: string
  description: string
  /** The site can't work without these, so they stay on. */
  required?: boolean
}

export type CookieNoticeProps = {
  title?: string
  children?: React.ReactNode
  kinds: CookieKind[]
  /** Called with the values of the kinds that were allowed. Save them, and stop showing the notice. */
  onChoose: (allowed: string[]) => void
  /** Kinds that were allowed before, for when someone comes back to change their mind. */
  defaultAllowed?: string[]
  /** Link to the full policy. */
  policy?: { label: string; href: string }
  /** Puts the notice in a corner of the screen. */
  fixed?: boolean
  className?: string
}

export function CookieNotice({
  title = "Cookies on this site",
  children,
  kinds,
  onChoose,
  defaultAllowed = [],
  policy,
  fixed,
  className,
}: CookieNoticeProps) {
  const id = React.useId()
  const [open, setOpen] = React.useState(false)
  const [allowed, setAllowed] = React.useState(defaultAllowed)
  const needed = kinds.filter((kind) => kind.required).map((kind) => kind.value)
  const choose = (values: string[]) => onChoose(kinds.map((kind) => kind.value).filter((value) => needed.includes(value) || values.includes(value)))
  return (
    <section
      aria-labelledby={`${id}-title`}
      className={cn(
        "w-full max-w-md rounded-2xl bg-popover text-[13px] text-popover-foreground transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] starting:translate-y-4 starting:opacity-0 motion-reduce:transition-none",
        lifted,
        fixed && "fixed bottom-4 left-4 z-50 w-[calc(100vw-2rem)]",
        className
      )}
    >
      <div className="p-5 pb-4">
        <h2 id={`${id}-title`} className="flex items-center gap-2 text-sm font-semibold tracking-[-0.01em]">
          <Cookie aria-hidden className="size-4 text-amber-700 dark:text-amber-400" />
          {title}
        </h2>
        <div className="mt-1.5 leading-5 text-pretty text-muted-foreground">
          {children}{" "}
          {policy && (
            <a
              href={policy.href}
              className="rounded-sm text-foreground underline decoration-foreground/30 underline-offset-3 outline-none hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {policy.label}
            </a>
          )}
        </div>
      </div>
      <div id={`${id}-kinds`}>
        <Collapse open={open}>
          <ul className="mx-5 divide-y divide-border/70 border-t border-border/70">
            {kinds.map((kind) => (
              <li key={kind.value} className="py-3">
                <Switch
                  row
                  label={kind.label}
                  description={kind.description}
                  checked={kind.required || allowed.includes(kind.value)}
                  disabled={kind.required}
                  onCheckedChange={(on) => setAllowed(on ? [...allowed, kind.value] : allowed.filter((value) => value !== kind.value))}
                />
              </li>
            ))}
          </ul>
        </Collapse>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-foreground/8 px-5 py-3.5">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-kinds`}
          onClick={() => setOpen(!open)}
          className="mr-auto flex h-8 cursor-pointer items-center gap-1 rounded-md font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          {open ? "Fewer options" : "Choose"}
          <ChevronDown aria-hidden className={cn("size-3.5 transition-[rotate] duration-200", open && "rotate-180")} />
        </button>
        {open ? (
          <SwankButton variant="primary" onClick={() => choose(allowed)}>
            Save my choice
          </SwankButton>
        ) : (
          <>
            {/* The same look on purpose: refusing has to be as easy as agreeing. */}
            <SwankButton onClick={() => choose([])}>Only needed</SwankButton>
            <SwankButton onClick={() => choose(kinds.map((kind) => kind.value))}>Allow all</SwankButton>
          </>
        )}
      </div>
    </section>
  )
}
