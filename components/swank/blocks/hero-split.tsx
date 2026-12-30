"use client"

import * as React from "react"
import { Check, Star } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { cn } from "@/lib/utils"

export type HeroSplitProps = {
  title: React.ReactNode
  text: string
  formLabel?: string
  action?: string
  onSubmit?: (email: string) => void
  proof?: { people: string[]; stars: number; text: string }
  children: React.ReactNode
  className?: string
}

export function HeroSplit({ title, text, formLabel = "Your email", action = "Join", onSubmit, proof, children, className }: HeroSplitProps) {
  const [sent, setSent] = React.useState(false)
  return (
    <section className={cn("mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.05fr_1fr] md:gap-14", className)}>
      <div>
        <h1 className="text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-md text-base leading-7 text-pretty text-muted-foreground">{text}</p>
        <form
          className="mt-8 flex max-w-md items-center rounded-full bg-background p-1 shadow-xs ring-1 ring-border transition-shadow focus-within:ring-2 focus-within:ring-ring dark:bg-input/30"
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit?.(String(new FormData(event.currentTarget).get("email")))
            setSent(true)
          }}
        >
          {sent ? (
            <p role="status" className="flex h-10 flex-1 items-center gap-2 px-4 text-sm">
              <Check aria-hidden className="size-4 text-emerald-600 dark:text-emerald-400" />
              Thank you, we will write soon
            </p>
          ) : (
            <>
              <input
                required
                type="email"
                name="email"
                aria-label={formLabel}
                placeholder={formLabel}
                autoComplete="email"
                className="h-10 min-w-0 flex-1 bg-transparent px-4 text-sm outline-none"
              />
              <button
                type="submit"
                className="h-10 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-[background-color,scale] outline-none hover:bg-primary/85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-98"
              >
                {action}
              </button>
            </>
          )}
        </form>
        {proof && (
          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-1.5">
              {proof.people.map((name) => (
                <SwankAvatar key={name} name={name} className="size-8 ring-2 ring-background" />
              ))}
            </div>
            <div>
              <span role="img" aria-label={`${proof.stars} of 5 stars`} className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    aria-hidden
                    className={cn("size-3.5", i <= proof.stars ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40")}
                  />
                ))}
              </span>
              <p className="mt-0.5 text-[13px] text-muted-foreground">{proof.text}</p>
            </div>
          </div>
        )}
      </div>
      <div className="relative">{children}</div>
    </section>
  )
}
