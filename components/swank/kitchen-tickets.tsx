"use client"

import * as React from "react"
import { Check, ChefHat, TriangleAlert, Undo2 } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type TicketDish = {
  id: string
  name: string
  count: number
  /** Changes to the dish, such as "No onion". */
  changes?: string[]
  /** An allergy to look out for, shown in red. */
  allergy?: string
  /** Which part of the kitchen makes it. */
  station: string
  done?: boolean
}
export type KitchenTicket = {
  id: string
  /** Where it goes, such as "Table 7" or "Pick-up". */
  place: string
  server?: string
  /** When the order came in, in milliseconds. */
  placed: number
  dishes: TicketDish[]
  /** Set once the ticket has left the kitchen. */
  sent?: number
}

export type KitchenTicketsProps = {
  /** All orders, also the ones that already left, so they can be brought back. */
  tickets: KitchenTicket[]
  /** Called when a dish is ticked or a ticket is sent or brought back. */
  onTicketsChange: (tickets: KitchenTicket[]) => void
  /** Minutes until a ticket turns amber, and then red. */
  warnAfter?: [soon: number, late: number]
  className?: string
}

export function KitchenTickets({ tickets, onTicketsChange, warnAfter = [8, 14], className }: KitchenTicketsProps) {
  const [now, setNow] = React.useState(() => Date.now())
  const [station, setStation] = React.useState("All")
  React.useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  const stations = ["All", ...new Set(tickets.flatMap((ticket) => ticket.dishes.map((dish) => dish.station)))]
  const mine = (dish: TicketDish) => station === "All" || dish.station === station
  const open = tickets.filter((ticket) => !ticket.sent && ticket.dishes.some(mine)).sort((a, b) => a.placed - b.placed)
  const last = tickets.filter((ticket) => ticket.sent).sort((a, b) => b.sent! - a.sent!)[0]
  const totals = new Map<string, number>()
  for (const ticket of open)
    for (const dish of ticket.dishes) if (mine(dish) && !dish.done) totals.set(dish.name, (totals.get(dish.name) ?? 0) + dish.count)
  const change = (id: string, next: (ticket: KitchenTicket) => KitchenTicket) =>
    onTicketsChange(tickets.map((one) => (one.id === id ? next(one) : one)))
  return (
    <section aria-label="Kitchen orders" className={cn("@container w-full text-[13px]", className)}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <SegmentedControl label="Station" options={stations} value={station} onValueChange={setStation} className="max-w-full overflow-x-auto" />
        <SwankButton size="sm" disabled={!last} onClick={() => change(last.id, (ticket) => ({ ...ticket, sent: undefined }))}>
          <Undo2 /> {last ? `Bring back ${last.place.toLowerCase()}` : "Nothing to bring back"}
        </SwankButton>
      </div>
      <ul aria-label="Dishes still to make" className="mb-3 flex gap-1.5 overflow-x-auto rounded-xl bg-muted/60 p-2 empty:hidden">
        {[...totals]
          .sort((a, b) => b[1] - a[1])
          .map(([name, count]) => (
            <li
              key={name}
              className="flex shrink-0 items-center gap-1.5 rounded-lg bg-background px-2 py-1 text-xs shadow-xs ring-1 ring-border/60 dark:bg-foreground/8"
            >
              <span className="font-semibold tabular-nums">{count}</span> {name}
            </li>
          ))}
      </ul>
      {open.length === 0 && (
        <div className="flex flex-col items-center rounded-xl border border-dashed border-border py-14 text-center">
          <ChefHat aria-hidden className="size-6 text-muted-foreground" />
          <p className="mt-2 font-medium">All orders are out</p>
        </div>
      )}
      <ol className="grid items-start gap-3 @md:grid-cols-2 @3xl:grid-cols-3">
        {open.map((ticket) => {
          const passed = Math.max(0, Math.floor((now - ticket.placed) / 1000))
          const heat = passed >= warnAfter[1] * 60 ? 2 : passed >= warnAfter[0] * 60 ? 1 : 0
          const ready = ticket.dishes.every((dish) => dish.done)
          return (
            <li
              key={ticket.id}
              className="overflow-hidden rounded-xl bg-card shadow-sm ring-1 ring-border transition-[opacity,scale] duration-300 starting:scale-95 starting:opacity-0"
            >
              <div
                className={cn(
                  "flex items-center justify-between gap-2 px-3 py-2.5 transition-colors duration-500",
                  ["bg-foreground/6", "bg-amber-400 text-amber-950", "bg-red-600 text-white"][heat]
                )}
              >
                <div className="min-w-0">
                  <h4 className="truncate text-sm font-semibold">{ticket.place}</h4>
                  {ticket.server && <p className="truncate text-xs opacity-80">{ticket.server}</p>}
                </div>
                <span className="text-lg font-semibold tabular-nums" aria-label={`Waiting ${Math.floor(passed / 60)} minutes`}>
                  {Math.floor(passed / 60)}:{String(passed % 60).padStart(2, "0")}
                </span>
              </div>
              <ul className="divide-y divide-dashed divide-border px-1.5 py-1">
                {ticket.dishes.map((dish) => (
                  <li key={dish.id} className={cn(!mine(dish) && "opacity-35")}>
                    <button
                      type="button"
                      aria-pressed={Boolean(dish.done)}
                      disabled={!mine(dish)}
                      onClick={() =>
                        change(ticket.id, (one) => ({
                          ...one,
                          dishes: one.dishes.map((other) => (other === dish ? { ...dish, done: !dish.done } : other)),
                        }))
                      }
                      className="flex min-h-11 w-full gap-2.5 rounded-md px-1.5 py-2 text-left outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring disabled:hover:bg-transparent"
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "flex size-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold tabular-nums transition-colors",
                          dish.done ? "bg-emerald-600 text-white" : "bg-foreground/8"
                        )}
                      >
                        {dish.done ? <Check className="size-3.5" /> : dish.count}
                      </span>
                      <span className="min-w-0 flex-1 pt-0.5">
                        <span className={cn("block font-medium transition-colors", dish.done && "text-muted-foreground line-through")}>
                          {dish.name}
                          {dish.done && dish.count > 1 ? <span className="tabular-nums"> ({dish.count})</span> : <span className="sr-only">, {dish.count}</span>}
                        </span>
                        {dish.changes?.map((text) => (
                          <span key={text} className="block text-xs text-muted-foreground">
                            {text}
                          </span>
                        ))}
                        {dish.allergy && (
                          <span className="mt-1 inline-flex items-center gap-1 rounded-md bg-red-500/12 px-1.5 py-0.5 text-xs font-semibold text-red-700 dark:text-red-300">
                            <TriangleAlert aria-hidden className="size-3" /> {dish.allergy}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="p-2 pt-1">
                <SwankButton
                  variant={ready ? "primary" : "secondary"}
                  className="h-10 w-full"
                  onClick={() => change(ticket.id, (one) => ({ ...one, sent: Date.now() }))}
                >
                  <Check /> {ready ? "Ready to serve" : "Send anyway"}
                </SwankButton>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
