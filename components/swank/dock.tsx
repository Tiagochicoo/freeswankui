import * as React from "react"

import { cn } from "@/lib/utils"

export type DockItem = { label: string; icon: React.ReactNode; href?: string; onSelect?: () => void; active?: boolean }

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
      <ul ref={row} className="flex items-end gap-2 rounded-2xl bg-card/80 p-2 shadow-lg ring-1 ring-border backdrop-blur" style={{ height: size + 16 }}>
        {items.map(({ label, icon, href, onSelect, active }) => {
          const Tag = href ? "a" : "button"
          return (
            <li key={label} className="relative w-(--swank-size) shrink-0 transition-[width] duration-150 ease-out" style={{ "--swank-size": `${size}px` } as React.CSSProperties}>
              <Tag
                {...(href ? { href } : { type: "button" as const })}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                onClick={onSelect}
                className="group/dock flex aspect-square w-full items-center justify-center rounded-xl bg-muted text-foreground outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring [&>svg]:size-[45%]"
              >
                {icon}
                <span aria-hidden className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full rounded-md bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background opacity-0 transition-opacity group-hover/dock:opacity-100 group-focus-visible/dock:opacity-100">{label}</span>
              </Tag>
              {active && <span aria-hidden className="absolute -bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-foreground" />}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
