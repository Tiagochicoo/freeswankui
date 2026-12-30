"use client"

import * as React from "react"
import { ArrowUp, LayoutGrid, Sparkles, Store } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type ShopNavItem = { id: string; label: string; icon: React.ReactNode; badge?: string; items?: { id: string; label: string }[] }

export function ShopNav({
  shop,
  items,
  active,
  onSelect,
  suggestions,
  onAsk,
  className,
}: {
  shop: { name: string; note: string; open: boolean }
  items: ShopNavItem[]
  active: string
  onSelect: (id: string) => void
  suggestions: string[]
  onAsk: (question: string) => Promise<string>
  className?: string
}) {
  const [side, setSide] = React.useState<"Shop" | "Ask">("Shop")
  const [chat, setChat] = React.useState<{ from: "you" | "it"; text: string }[]>([])
  const [text, setText] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const end = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const list = end.current
    if (list) list.scrollTop = list.scrollHeight
  }, [chat, busy])
  const ask = async (question: string) => {
    if (!question.trim() || busy) return
    setChat((now) => [...now, { from: "you", text: question.trim() }])
    setText("")
    setBusy(true)
    const answer = await onAsk(question.trim())
    setChat((now) => [...now, { from: "it", text: answer }])
    setBusy(false)
  }
  return (
    <aside
      aria-label="Shop"
      className={cn("flex h-150 w-68 flex-col rounded-3xl bg-sidebar p-3 text-[13px] text-sidebar-foreground ring-1 ring-border/70", className)}
    >
      <div className="flex items-center gap-2.5 px-1 pb-3">
        <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-700 text-white">
          <Store aria-hidden className="size-4.5" />
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate font-semibold">{shop.name}</p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span aria-hidden className={cn("size-1.5 rounded-full", shop.open ? "bg-emerald-500" : "bg-foreground/30")} />
            {shop.note}
          </p>
        </div>
      </div>
      <div role="group" aria-label="Side" className="relative grid shrink-0 grid-cols-2 rounded-xl bg-foreground/6 p-1">
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-lg bg-background shadow-xs transition-transform duration-300 ease-out motion-reduce:transition-none dark:bg-foreground/12",
            side === "Ask" && "translate-x-full"
          )}
        />
        {(["Shop", "Ask"] as const).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={side === name}
            onClick={() => setSide(name)}
            className="relative flex h-7.5 items-center justify-center gap-1.5 rounded-lg font-medium text-muted-foreground transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:text-foreground"
          >
            {name === "Ask" ? <Sparkles aria-hidden className="size-3.5" /> : <LayoutGrid aria-hidden className="size-3.5" />}
            {name}
          </button>
        ))}
      </div>
      {side === "Shop" ? (
        <nav aria-label="Pages" className="mt-3 min-h-0 flex-1 overflow-y-auto transition-opacity duration-300 starting:opacity-0">
          <ul className="space-y-0.5 p-px">
            {items.map((item) => {
              const inside = item.id === active || !!item.items?.some((sub) => sub.id === active)
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={active === item.id ? "page" : undefined}
                    aria-expanded={item.items ? inside : undefined}
                    onClick={() => onSelect(item.id)}
                    className={cn(
                      "flex h-9 w-full items-center gap-2.5 rounded-xl px-2.5 transition-colors outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4.5",
                      active === item.id && "bg-foreground/8 font-medium",
                      !inside && "text-muted-foreground"
                    )}
                  >
                    {item.icon}
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge && <Badge tone="amber">{item.badge}</Badge>}
                  </button>
                  {item.items && (
                    <Collapse open={inside}>
                      <ul className="relative ml-4.5 border-l border-border py-1 pl-3.5">
                        {item.items.map((sub) => (
                          <li key={sub.id}>
                            <button
                              type="button"
                              aria-current={active === sub.id ? "page" : undefined}
                              onClick={() => onSelect(sub.id)}
                              className="relative flex h-8 w-full items-center rounded-lg px-2 text-left text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                            >
                              {active === sub.id && <span aria-hidden className="absolute -left-[15.5px] h-5 w-0.5 rounded-full bg-foreground" />}
                              {sub.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </Collapse>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
      ) : (
        <div className="mt-3 flex min-h-0 flex-1 flex-col transition-opacity duration-300 starting:opacity-0">
          <div ref={end} aria-live="polite" className="min-h-0 flex-1 space-y-3 overflow-y-auto px-1 pb-3">
            {chat.length === 0 && (
              <div className="flex h-full flex-col justify-end">
                <p className="mb-2 text-xs text-muted-foreground">Try one of these</p>
                <ul className="space-y-1.5">
                  {suggestions.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => ask(item)}
                        className="w-full rounded-2xl bg-background px-3 py-2 text-left leading-5 ring-1 ring-border/70 transition-shadow outline-none hover:shadow-sm focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {chat.map((item, i) => (
              <p
                key={i}
                className={cn(
                  "w-fit max-w-[92%] leading-5.5 transition-[opacity,translate] duration-300 starting:translate-y-2 starting:opacity-0",
                  item.from === "you" ? "ml-auto rounded-2xl rounded-br-md bg-foreground px-3 py-2 text-background" : "text-pretty"
                )}
              >
                {item.text}
              </p>
            ))}
            {busy && <ShimmerText>Looking through the shop</ShimmerText>}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              ask(text)
            }}
            className="flex items-center gap-1.5 rounded-2xl bg-background p-1.5 pl-3 shadow-xs ring-1 ring-border/70 focus-within:ring-2 focus-within:ring-ring"
          >
            <input
              aria-label="Ask about your shop"
              placeholder="Ask about your shop"
              value={text}
              onChange={(event) => setText(event.target.value)}
              className="min-w-0 flex-1 bg-transparent outline-none"
            />
            <SwankButton type="submit" variant="primary" size="icon-sm" aria-label="Ask" disabled={!text.trim() || busy}>
              <ArrowUp />
            </SwankButton>
          </form>
        </div>
      )}
    </aside>
  )
}
