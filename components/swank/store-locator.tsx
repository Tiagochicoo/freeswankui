"use client"

import * as React from "react"
import { Navigation, Phone, Search } from "lucide-react"

import { Badge, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { fieldClass } from "@/components/swank/form-field"
import { Switch } from "@/components/swank/switch"
import { cn } from "@/lib/utils"

export type StoreHours = [open: number, close: number] | null
export type StorePlace = {
  id: string
  name: string
  street: string
  /** Its place on the map in percent, from the left and from the top. */
  x: number
  y: number
  /** Distance in kilometers. */
  distance: number
  /** Seven entries, starting on Sunday. Hours count from 0 to 24, so 17.5 is half past five. Use null for a closed day. */
  hours: StoreHours[]
  phone?: string
  /** What people can do there, such as "Repairs". */
  services?: string[]
}

export type StoreLocatorProps = {
  stores: StorePlace[]
  /** The id of the chosen shop. */
  value?: string
  onValueChange: (value?: string) => void
  /** Used to tell what is open. */
  now: Date
  /** Where the visitor is, in percent of the map. */
  you?: { x: number; y: number }
  /** Called from the button on a shop, to open a route in a maps app. */
  onDirections?: (store: StorePlace) => void
  /** Your own map picture. A drawn town is shown when it is left out. */
  map?: React.ReactNode
  className?: string
}

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
const clock = (hour: number) => `${String(Math.floor(hour)).padStart(2, "0")}:${String(Math.round((hour % 1) * 60)).padStart(2, "0")}`

/** Says if a shop is open, and when that changes next. */
function opening(store: StorePlace, now: Date) {
  const day = now.getDay()
  const hour = now.getHours() + now.getMinutes() / 60
  const today = store.hours[day]
  if (today && hour >= today[0] && hour < today[1]) return { open: true, soon: today[1] - hour <= 1, text: `until ${clock(today[1])}` }
  if (today && hour < today[0]) return { open: false, soon: false, text: `opens ${clock(today[0])}` }
  for (let i = 1; i <= 7; i++) {
    const next = store.hours[(day + i) % 7]
    if (next) return { open: false, soon: false, text: `opens ${i === 1 ? "tomorrow" : dayNames[(day + i) % 7]} ${clock(next[0])}` }
  }
  return { open: false, soon: false, text: "no opening hours" }
}

/** A made-up town, so it looks like a map before you connect a real one. */
function DrawnTown() {
  const road = "fill-none stroke-white dark:stroke-stone-700"
  return (
    <svg aria-hidden viewBox="0 0 600 480" preserveAspectRatio="none" className="absolute inset-0 size-full">
      <rect width={600} height={480} className="fill-stone-200/80 dark:fill-stone-900" />
      <path d="M0 330 C90 300 150 392 260 372 S430 296 600 350 V480 H0Z" className="fill-sky-200 dark:fill-sky-950" />
      <path d="M0 330 C90 300 150 392 260 372 S430 296 600 350" strokeWidth={9} className="fill-none stroke-amber-100 dark:stroke-stone-800" />
      <path
        d="M392 62 h122 a14 14 0 0 1 14 14 v74 a14 14 0 0 1 -14 14 h-98 a24 24 0 0 1 -24 -24z"
        className="fill-emerald-200/90 dark:fill-emerald-950"
      />
      <path d="M36 196 h74 v62 h-74z" className="fill-emerald-200/90 dark:fill-emerald-950" />
      <ellipse cx={470} cy={112} rx={27} ry={14} className="fill-sky-200 dark:fill-sky-950" />
      {[
        [30, 24, 56, 42],
        [98, 24, 40, 42],
        [30, 84, 40, 56],
        [84, 84, 54, 56],
        [180, 24, 70, 46],
        [262, 24, 70, 46],
        [180, 88, 46, 54],
        [240, 88, 92, 54],
        [180, 196, 64, 50],
        [256, 196, 76, 50],
        [180, 260, 92, 40],
        [286, 260, 46, 50],
        [392, 196, 56, 46],
        [460, 196, 68, 46],
        [392, 256, 82, 34],
        [556, 24, 30, 60],
        [556, 98, 30, 66],
        [556, 196, 30, 70],
        [130, 196, 12, 90],
      ].map(([x, y, width, height], i) => (
        <rect key={i} x={x} y={y} width={width} height={height} rx={4} className="fill-stone-300/70 dark:fill-stone-800/80" />
      ))}
      <g strokeWidth={12} className={road}>
        <path d="M0 168 H600 M159 0 V350 M362 0 V480 M542 0 V330" />
      </g>
      <g strokeWidth={6} className={road}>
        <path d="M0 74 H362 M159 252 H362 M362 250 H600 M252 0 V168 M250 168 V370 M0 276 H159 M78 0 V168" />
      </g>
      <path d="M0 236 C120 214 190 128 330 132 S520 30 600 0" strokeWidth={15} className="fill-none stroke-amber-200 dark:stroke-amber-900/40" />
      <path d="M353 356 V480 M371 352 V480" strokeWidth={2} className="stroke-stone-400/70 dark:stroke-stone-600" />
    </svg>
  )
}

export function StoreLocator({ stores, value, onValueChange, now, you, onDirections, map, className }: StoreLocatorProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const [query, setQuery] = React.useState("")
  const [openOnly, setOpenOnly] = React.useState(false)
  const [over, setOver] = React.useState<string>()
  const shown = stores
    .filter((store) => `${store.name} ${store.street} ${store.services?.join(" ") ?? ""}`.toLowerCase().includes(query.trim().toLowerCase()))
    .filter((store) => !openOnly || opening(store, now).open)
    .sort((a, b) => a.distance - b.distance)
  const numbers = new Map(stores.toSorted((a, b) => a.distance - b.distance).map((store, i) => [store.id, i + 1]))
  const pick = (id: string, fromMap?: boolean) => {
    onValueChange(id === value ? undefined : id)
    // Scrolls the list only, never the page.
    if (fromMap)
      setTimeout(() => {
        const row = root.current?.querySelector<HTMLElement>(`[data-row="${CSS.escape(id)}"]`)
        const list = row?.parentElement
        if (row && list) list.scrollTo({ top: row.offsetTop - list.offsetTop - 8, behavior: "smooth" })
      }, 260)
  }
  return (
    <div ref={root} className={cn("@container w-full text-[13px]", className)}>
      <div className="grid overflow-hidden rounded-2xl bg-card shadow-xs ring-1 ring-border/70 @2xl:h-[30rem] @2xl:grid-cols-[19rem_minmax(0,1fr)]">
        <div className="order-2 flex min-h-0 flex-col @2xl:order-none @2xl:border-r @2xl:border-border/70">
          <div className="space-y-3 border-b border-border/70 p-3.5">
            <div className={fieldClass}>
              <Search aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
              <input
                type="search"
                aria-label="Search shops"
                placeholder="Street, shop or service"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-9 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex items-center justify-between gap-2">
              <p role="status" className="text-muted-foreground tabular-nums">
                {shown.length} {shown.length === 1 ? "shop" : "shops"}
              </p>
              <Switch label="Open now" checked={openOnly} onCheckedChange={setOpenOnly} />
            </div>
          </div>
          <ul className="relative min-h-0 flex-1 space-y-0.5 overflow-y-auto overscroll-contain p-1.5">
            {shown.map((store) => {
              const state = opening(store, now)
              const chosen = store.id === value
              return (
                <li
                  key={store.id}
                  data-row={store.id}
                  onPointerEnter={() => setOver(store.id)}
                  onPointerLeave={() => setOver(undefined)}
                  className={cn("rounded-xl transition-colors", chosen ? "bg-brand-500/8 ring-1 ring-brand-500/35" : "hover:bg-muted/60")}
                >
                  <button
                    type="button"
                    aria-expanded={chosen}
                    onClick={() => pick(store.id)}
                    className="flex w-full cursor-pointer items-start gap-3 rounded-xl p-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors",
                        chosen ? "bg-brand-600 text-white dark:bg-brand-500" : "bg-foreground/8 text-foreground/75"
                      )}
                    >
                      {numbers.get(store.id)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="truncate font-semibold">{store.name}</span>
                        <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{store.distance.toFixed(1)} km</span>
                      </span>
                      <span className="block truncate text-muted-foreground">{store.street}</span>
                      <span className="mt-0.5 block">
                        <span className={cn("font-medium", tones[state.open ? (state.soon ? "amber" : "green") : "red"].text)}>
                          {state.open ? (state.soon ? "Closes soon" : "Open") : "Closed"}
                        </span>
                        <span className="text-muted-foreground">, {state.text}</span>
                      </span>
                    </span>
                  </button>
                  <Collapse open={chosen}>
                    <div className="space-y-3 px-2.5 pt-1 pb-3 pl-11.5">
                      {store.services && (
                        <p className="flex flex-wrap gap-1">
                          {store.services.map((service) => (
                            <Badge key={service}>{service}</Badge>
                          ))}
                        </p>
                      )}
                      <dl className="grid grid-cols-[1fr_auto] gap-y-0.5 text-xs">
                        {[1, 2, 3, 4, 5, 6, 0].map((day) => {
                          const hours = store.hours[day]
                          const isToday = day === now.getDay()
                          return (
                            <React.Fragment key={day}>
                              <dt className={isToday ? "font-semibold" : "text-muted-foreground"}>{dayNames[day]}</dt>
                              <dd className={cn("text-right tabular-nums", isToday ? "font-semibold" : "text-muted-foreground")}>
                                {hours ? `${clock(hours[0])} to ${clock(hours[1])}` : "Closed"}
                              </dd>
                            </React.Fragment>
                          )
                        })}
                      </dl>
                      <div className="flex flex-wrap gap-2">
                        {onDirections && (
                          <SwankButton size="sm" variant="primary" onClick={() => onDirections(store)}>
                            <Navigation /> Directions
                          </SwankButton>
                        )}
                        {store.phone && (
                          <a
                            href={`tel:${store.phone.replace(/\s/g, "")}`}
                            className="inline-flex h-7 items-center gap-1.5 rounded-md bg-background px-2.5 text-xs font-medium ring-1 ring-border outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring dark:bg-input/40"
                          >
                            <Phone aria-hidden className="size-3.5" /> {store.phone}
                          </a>
                        )}
                      </div>
                    </div>
                  </Collapse>
                </li>
              )
            })}
            {shown.length === 0 && (
              <li className="px-4 py-10 text-center text-pretty text-muted-foreground">
                <p>No shop fits that.</p>
                <SwankButton
                  size="sm"
                  className="mt-3"
                  onClick={() => {
                    setQuery("")
                    setOpenOnly(false)
                  }}
                >
                  Show all shops
                </SwankButton>
              </li>
            )}
          </ul>
        </div>
        <div role="group" aria-label="Map of shops" className="relative order-1 h-60 overflow-hidden bg-muted @2xl:order-none @2xl:h-auto">
          {map ?? <DrawnTown />}
          {you && (
            <span
              role="img"
              aria-label="You are here"
              className="absolute size-4 -translate-1/2 rounded-full border-[3px] border-white bg-sky-500 shadow-[0_0_0_7px_rgb(14_165_233/0.22),0_1px_4px_rgb(0_0_0/0.3)]"
              style={{ left: `${you.x}%`, top: `${you.y}%` }}
            />
          )}
          {stores.map((store) => {
            const visible = shown.includes(store)
            const chosen = store.id === value
            return (
              <button
                key={store.id}
                type="button"
                inert={!visible}
                aria-label={`${store.name}, ${store.distance.toFixed(1)} km`}
                aria-pressed={chosen}
                onClick={() => pick(store.id, true)}
                onPointerEnter={() => setOver(store.id)}
                onPointerLeave={() => setOver(undefined)}
                style={{ left: `${store.x}%`, top: `${store.y}%` }}
                className={cn(
                  "group absolute h-9.5 w-8 origin-bottom -translate-x-1/2 -translate-y-full cursor-pointer outline-none transition-[scale,opacity] duration-250 ease-[cubic-bezier(0.2,1.5,0.4,1)] motion-reduce:transition-none",
                  chosen ? "z-20 scale-130" : over === store.id ? "z-10 scale-115" : "",
                  !visible && "scale-50 opacity-0"
                )}
              >
                <svg aria-hidden viewBox="0 0 32 38" className="absolute inset-0 size-full drop-shadow-[0_2px_3px_rgb(0_0_0/0.3)]">
                  <path
                    d="M16 37 C14 31 2 26 2 15.5 A14 14 0 0 1 30 15.5 C30 26 18 31 16 37Z"
                    strokeWidth={2}
                    className={cn(
                      "stroke-white transition-colors group-focus-visible:stroke-ring dark:stroke-stone-950",
                      chosen
                        ? "fill-brand-600 dark:fill-brand-500"
                        : opening(store, now).open
                          ? "fill-stone-800 dark:fill-stone-200"
                          : "fill-stone-500 dark:fill-stone-500"
                    )}
                  />
                </svg>
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 top-[9px] text-center text-xs leading-none font-bold tabular-nums",
                    chosen || !opening(store, now).open ? "text-white" : "text-white dark:text-stone-900"
                  )}
                >
                  {numbers.get(store.id)}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
