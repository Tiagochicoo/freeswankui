"use client"

import * as React from "react"
import { ArrowUp, LayoutGrid, Sparkles, Store } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { SegmentedControl } from "@/components/swank/segmented-control"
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
  children,
  className,
}: {
  shop: { name: string; note: string; open: boolean; mark?: React.ReactNode; /** A background class for the mark. */ tint?: string }
  items: ShopNavItem[]
  active: string
  onSelect: (id: string) => void
  suggestions: string[]
  /** Resolve with the answer. If it fails, the person can send the question again. */ onAsk: (question: string) => Promise<string>
  /** Sits under the pages. */ children?: React.ReactNode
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
  const [failed, setFailed] = React.useState<string>()
  const ask = async (question: string) => {
    if (!question.trim() || busy) return
    setChat((now) => [...now, { from: "you", text: question.trim() }])
    setText("")
    setFailed(undefined)
    setBusy(true)
    try {
      const answer = await onAsk(question.trim())
      setChat((now) => [...now, { from: "it", text: answer }])
    } catch {
      setChat((now) => now.slice(0, -1))
      setFailed(question.trim())
    } finally {
      setBusy(false)
    }
  }
  return (
    <aside
      aria-label="Shop"
      className={cn("flex h-150 w-68 flex-col rounded-3xl bg-sidebar p-3 text-[13px] text-sidebar-foreground ring-1 ring-border/70", className)}
    >
      <div className="flex items-center gap-2.5 px-1 pb-3">
        <span aria-hidden className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-b from-white/25 to-white/0 text-white shadow-[0_1px_2px_rgb(0_0_0/0.2)] [&_svg]:size-4.5", shop.tint ?? "bg-emerald-700")}>
          {shop.mark ?? <Store />}
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate font-semibold">{shop.name}</p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span aria-hidden className={cn("size-1.5 rounded-full", shop.open ? "bg-emerald-500" : "bg-foreground/30")} />
            {shop.note}
          </p>
        </div>
      </div>
      <SegmentedControl
        label="Side"
        value={side}
        onValueChange={setSide}
        options={[
          { value: "Shop", label: <><LayoutGrid aria-hidden /> Shop</> },
          { value: "Ask", label: <><Sparkles aria-hidden /> Ask</> },
        ]}
        className="w-full shrink-0 [&>label]:flex-1"
      />
      {side === "Shop" ? (
        <>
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
                        "flex h-9 w-full cursor-pointer items-center gap-2.5 pointer-coarse:h-10 rounded-xl px-2.5 transition-colors outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4.5",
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
                                className="relative flex h-8 w-full cursor-pointer items-center pointer-coarse:h-10 rounded-lg px-2 text-left text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:font-medium aria-[current=page]:text-foreground"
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
          {children && <div className="shrink-0 pt-2">{children}</div>}
        </>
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
            {failed && (
              <div role="alert" className="rounded-2xl bg-red-500/10 px-3 py-2 leading-5 text-red-700 dark:text-red-400">
                That didn’t go through.{" "}
                <button
                  type="button"
                  onClick={() => ask(failed)}
                  className="relative cursor-pointer rounded-sm font-medium underline underline-offset-3 after:absolute after:-inset-1.5 focus-visible:outline-2 focus-visible:outline-ring"
                >
                  Ask again
                </button>
              </div>
            )}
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
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground pointer-coarse:text-base"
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
