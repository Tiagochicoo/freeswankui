import * as React from "react"

import { cn } from "@/lib/utils"

export type DockItem = { label: string; icon: React.ReactNode; href?: string; onSelect?: () => void; active?: boolean; /** Any CSS color. Turns the icon into a tile with that color. */ color?: string; /** A small count in the corner. */ badge?: number }

/** A row of icons that swell as the pointer comes near. */
export function Dock({ items, size = 44, zoom = 1.6, className, ...props }: React.ComponentProps<"nav"> & { items: DockItem[]; size?: number; zoom?: number }) {
  const row = React.useRef<HTMLUListElement>(null)
  const swell = (x: number | null) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Distances use the resting layout, so growing icons don't push each other around.
    const box = row.current!.parentElement!.getBoundingClientRect()
    const rest = size + 8
    const from = box.left + box.width / 2 - (items.length * rest - 8) / 2
    ;[...row.current!.children].forEach((child, i) => {
      const far = x === null ? Infinity : Math.abs(x - (from + i * rest + size / 2))
      const near = Math.max(0, Math.cos(Math.min(1, far / (size * 2.6)) * (Math.PI / 2)))
      ;(child as HTMLElement).style.setProperty("--swank-size", `${size * (1 + (zoom - 1) * near)}px`)
    })
  }
  return (
    <nav aria-label="Dock" className={cn("w-fit", className)} onPointerMove={(event) => event.pointerType === "mouse" && swell(event.clientX)} onPointerLeave={() => swell(null)} {...props}>
      <ul ref={row} className="flex items-end gap-2 rounded-[20px] bg-card/60 p-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_1px_2px_rgb(0_0_0/0.12),0_20px_36px_-14px_rgb(0_0_0/0.45)] ring-1 ring-black/10 backdrop-blur-xl backdrop-saturate-150 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_20px_36px_-12px_black] dark:ring-white/14" style={{ height: size + 16 }}>
        {items.map(({ label, icon, href, onSelect, active, color, badge }) => {
          const Tag = href ? "a" : "button"
          return (
            <li key={label} className="relative w-(--swank-size) shrink-0 transition-[width] duration-150 ease-out" style={{ "--swank-size": `${size}px` } as React.CSSProperties}>
              <Tag
                {...(href ? { href } : { type: "button" as const })}
                aria-label={badge ? `${label}, ${badge} new` : label}
                aria-current={active ? "page" : undefined}
                onClick={onSelect}
                className={cn(
                  "group/dock relative flex aspect-square w-full items-center justify-center rounded-[27%] outline-none transition-[translate,filter] duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-0.5 active:brightness-90 [&>svg]:size-[50%]",
                  color ? "text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.45),inset_0_0_0_0.5px_rgb(0_0_0/0.2),0_2px_4px_rgb(0_0_0/0.22)] [&>svg]:drop-shadow-[0_1px_1px_rgb(0_0_0/0.25)]" : "bg-muted text-foreground hover:bg-accent"
                )}
                style={color ? { background: `linear-gradient(color-mix(in oklab, ${color} 72%, white), ${color} 60%, color-mix(in oklab, ${color} 88%, black))` } : undefined}
              >
                {icon}
                {badge ? <span aria-hidden className="absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] leading-none font-semibold text-white tabular-nums shadow-[0_1px_2px_rgb(0_0_0/0.4)]">{badge}</span> : null}
                <span aria-hidden className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full rounded-lg bg-foreground px-2.5 py-1 text-xs font-medium whitespace-nowrap text-background opacity-0 transition-opacity group-hover/dock:opacity-100 group-focus-visible/dock:opacity-100">{label}</span>
              </Tag>
              {active && <span aria-hidden className="absolute -bottom-[6.5px] left-1/2 size-1 -translate-x-1/2 rounded-full bg-foreground" />}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
