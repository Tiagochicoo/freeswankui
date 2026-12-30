"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"

import { AvatarStack } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type WaitlistPlace = {
  /** Their number in line. */
  place: number
  /** Their own link to share. */
  link: string
  /** Friends who joined with it so far. */
  friends?: number
}

export type WaitlistSectionProps = {
  /** A short line over the title, such as the opening date. */
  label?: string
  title: string
  text: string
  /** How many people are waiting. */
  waiting: number
  /** Names for the small portraits. */
  names?: string[]
  /** Saves the email and returns their place. For someone who joined before, return their current place and friends. Throw an Error to show its message. */
  onJoin: (email: string) => Promise<WaitlistPlace>
  /** What friends unlock, fewest first. */
  rewards?: { friends: number; label: string }[]
  /** The name on the ticket. */
  product: string
  className?: string
}

export function WaitlistSection({ label, title, text, waiting, names = [], onJoin, rewards = [], product, className }: WaitlistSectionProps) {
  const id = React.useId()
  const done = React.useRef<HTMLDivElement>(null)
  const link = React.useRef<HTMLSpanElement>(null)
  const [email, setEmail] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState("")
  const [mine, setMine] = React.useState<WaitlistPlace>()
  const [copied, setCopied] = React.useState(false)
  const friends = mine?.friends ?? 0
  const top = rewards.at(-1)?.friends ?? 1

  const join = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError("Type a full email address, such as you@example.com.")
    setBusy(true)
    setError("")
    try {
      setMine(await onJoin(email.trim()))
      requestAnimationFrame(() => done.current?.focus({ preventScroll: true }))
    } catch (problem) {
      setError(problem instanceof Error && problem.message ? problem.message : "That did not work. Please try again.")
    }
    setBusy(false)
  }

  const ticket = (
    <div
      className="relative mx-auto w-full max-w-72 md:max-w-88 drop-shadow-[0_24px_32px_rgb(0_0_0/0.22)] transition-[rotate,scale] duration-700 ease-[cubic-bezier(0.2,1.2,0.4,1)] motion-reduce:transition-none dark:drop-shadow-[0_24px_32px_rgb(0_0_0/0.7)]"
      style={{ rotate: mine ? "0deg" : "-4deg" }}
    >
      {/* The notches are cut out with a mask, so the page shows through them. */}
      <div className="overflow-hidden rounded-3xl bg-linear-to-br from-[#fdeccf] via-[#f7b58a] to-[#d9607a] text-[#3b1524] [mask:radial-gradient(circle_11px_at_0_68%,#0000_98%,#000)_left/51%_100%_no-repeat,radial-gradient(circle_11px_at_100%_68%,#0000_98%,#000)_right/51%_100%_no-repeat]">
        <div className="flex aspect-[1/1.18] flex-col">
          <div className="flex h-[68%] flex-col p-6">
            <div className="flex items-center justify-between text-xs font-medium">
              <span>{product}</span>
              <span className="opacity-65">{label}</span>
            </div>
            <p className="mt-auto text-xs opacity-70">{mine ? "Your place" : "Next place"}</p>
            <p
              key={mine?.place ?? "next"}
              className="text-6xl leading-none font-semibold tracking-[-0.06em] tabular-nums transition-[opacity,translate] duration-600 starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none sm:text-7xl"
            >
              {(mine?.place ?? waiting + 1).toLocaleString("en-US")}
            </p>
          </div>
          <div className="flex flex-1 items-center gap-4 border-t-2 border-dashed border-[#3b1524]/25 px-6">
            <span className="min-w-0 flex-1 text-xs">
              <span className="block opacity-65">Holder</span>
              <span className="block truncate text-sm font-medium">{mine ? email : "You?"}</span>
            </span>
            <span aria-hidden className="flex h-8 items-stretch gap-[2px]">
              {[2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2].map((wide, i) => (
                <span key={i} className="bg-[#3b1524]/80" style={{ width: wide }} />
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <section className={cn("mx-auto w-full max-w-5xl px-5 py-14 sm:py-20", className)}>
      <div className="grid items-center gap-12 md:grid-cols-[1.15fr_1fr] md:gap-16">
        <div>
          {label && (
            <p className="mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-border">
              <span aria-hidden className="size-1.5 rounded-full bg-[#d9607a]" />
              {label}
            </p>
          )}
          <h2 className="text-4xl leading-[1.06] font-semibold tracking-[-0.045em] text-balance sm:text-5xl">{title}</h2>
          <p className="mt-4 max-w-md text-base leading-7 text-pretty text-muted-foreground">{text}</p>
          {mine ? (
            <div
              ref={done}
              tabIndex={-1}
              role="status"
              className="mt-8 max-w-md outline-none transition-[opacity,translate] duration-500 starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none"
            >
              <p className="text-sm font-medium">You're in. Bring friends to move up.</p>
              <div className="mt-3 flex items-center gap-1 rounded-xl bg-background py-1 pr-1 pl-3.5 text-sm shadow-xs ring-1 ring-border dark:bg-input/30">
                <span ref={link} className="min-w-0 flex-1 truncate text-muted-foreground">{mine.link}</span>
                <SwankButton
                  variant="primary"
                  aria-label="Copy your link"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(mine.link)
                      setCopied(true)
                      setTimeout(() => setCopied(false), 1600)
                    } catch {
                      // Copying can be blocked, so select the link to copy by hand.
                      getSelection()?.selectAllChildren(link.current!)
                    }
                  }}
                >
                  {copied ? <Check /> : <Copy />}
                  {copied ? "Copied" : "Copy"}
                </SwankButton>
              </div>
              {rewards.length > 0 && (
                <div className="mt-6">
                  <div
                    role="meter"
                    aria-label="Friends who joined"
                    aria-valuemin={0}
                    aria-valuemax={top}
                    aria-valuenow={Math.min(friends, top)}
                    className="h-1.5 overflow-hidden rounded-full bg-foreground/9"
                  >
                    <span
                      className="block h-full rounded-full bg-[#d9607a] transition-[width] duration-700"
                      style={{ width: `${Math.min(1, friends / top) * 100}%` }}
                    />
                  </div>
                  <ul className="mt-3 space-y-2 text-[13px]">
                    {rewards.map((reward) => (
                      <li key={reward.friends} className={cn("flex items-center gap-2.5", friends < reward.friends && "text-muted-foreground")}>
                        <span
                          className={cn(
                            "flex size-5 items-center justify-center rounded-full text-[10px] font-semibold tabular-nums",
                            friends >= reward.friends ? "bg-[#d9607a] text-white" : "ring-1 ring-border"
                          )}
                        >
                          {friends >= reward.friends ? <Check aria-hidden strokeWidth={3} className="size-3" /> : reward.friends}
                        </span>
                        {reward.label}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <>
              <form noValidate onSubmit={join} className="mt-8 max-w-md">
                <div
                  className={cn(
                    "flex items-center gap-1 rounded-2xl bg-background p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.05),0_8px_20px_-10px_rgb(0_0_0/0.15)] ring-1 ring-border outline-3 outline-transparent transition-[outline-color,box-shadow] focus-within:ring-foreground/40 focus-within:outline-ring/25 dark:bg-input/30",
                    error && "ring-red-500"
                  )}
                >
                  <input
                    type="email"
                    autoComplete="email"
                    aria-label="Your email"
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? `${id}-error` : undefined}
                    placeholder="you@example.com"
                    value={email}
                    disabled={busy}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      setError("")
                    }}
                    className="h-10 min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground pointer-coarse:text-base"
                  />
                  <SwankButton type="submit" variant="primary" size="lg" loading={busy}>
                    Save my place
                  </SwankButton>
                </div>
                {error && (
                  <p id={`${id}-error`} role="alert" className="mt-2 pl-1 text-[13px] text-red-700 dark:text-red-400">
                    {error}
                  </p>
                )}
              </form>
              <div className="mt-6 flex items-center gap-3 text-[13px] text-muted-foreground">
                {names.length > 0 && <AvatarStack names={names} max={4} size="size-7" />}
                <span>
                  <span className="font-medium text-foreground tabular-nums">{waiting.toLocaleString("en-US")}</span> people are waiting
                </span>
              </div>
            </>
          )}
        </div>
        {ticket}
      </div>
    </section>
  )
}
